import { webLink, waLink } from '../lib/links';

document.addEventListener('astro:page-load', () => {
  const root = document.querySelector<HTMLElement>('.builder');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = 'true';
  initBuilder(root);
});

function initBuilder(root: HTMLElement) {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const output = root.querySelector('output')!;
  const test = root.querySelector<HTMLAnchorElement>('#test')!;
  const copy = root.querySelector<HTMLButtonElement>('#copy')!;
  const label = copy.querySelector('span')!;
  const defaultLabel = label.textContent;
  const alert = root.querySelector<HTMLElement>('[role=alert]')!;
  const field = (name: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name="' + name + '"]')!;
  let timer: number;

  function resetFeedback() {
    window.clearTimeout(timer);
    alert.hidden = true;
    label.textContent = defaultLabel;
    copy.classList.remove('copied');
  }

  function update() {
    resetFeedback();
    const web = tabs[0].ariaSelected === 'true';
    const link = web ? webLink({
      url: field('url').value, source: field('source').value,
      medium: field('medium').value, campaign: field('campaign').value,
    }) : waLink(field('phone').value, field('message').value);

    const input = field(web ? 'url' : 'phone');
    input.setAttribute('aria-invalid', String(!link));
    copy.disabled = !link;
    if (link) {
      output.value = link.replace(/([?&])/g, '\n$1');
      test.href = link;
      test.removeAttribute('aria-disabled');
    } else {
      output.value = (web ? output.dataset.urlError : output.dataset.phoneError)!;
      test.removeAttribute('href');
      test.setAttribute('aria-disabled', 'true');
    }
  }

  function selectTab(active: HTMLButtonElement) {
    for (const tab of tabs) {
      tab.ariaSelected = String(tab === active);
      tab.tabIndex = tab === active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')!)!.hidden = tab !== active;
    }
    update();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[1] : tabs.find(t => t !== tab)!;
      selectTab(target);
      target.focus();
    });
  }

  root.addEventListener('input', update);
  copy.addEventListener('click', async () => {
    const link = test.href;
    if (!link) return;
    resetFeedback();
    try {
      await navigator.clipboard.writeText(link);
      if (link !== test.href) return;
      copy.classList.add('copied');
      label.textContent = copy.dataset.success!;
      timer = window.setTimeout(resetFeedback, 2000);
    } catch {
      output.value = link;
      alert.textContent = copy.dataset.error!;
      alert.hidden = false;
    }
  });
}
