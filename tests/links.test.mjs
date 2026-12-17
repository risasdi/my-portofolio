import { test } from 'node:test';
import assert from 'node:assert/strict';
import { webLink, waLink } from '../src/lib/links.ts';
import { samples } from '../src/i18n/translations.ts';

test('default campaign sends visitors to the live property site', () => {
  assert.equal(webLink(samples), 'https://nusantaraindahproperty.my.id/?utm_source=instagram&utm_medium=cpc&utm_campaign=open_house');
});

const data = { url:'example.org/sale?a=5&utm_source=old#cta', source:'meta', medium:'cpc', campaign:'Open & House' };
test('normalizes protocol, retains query and hash and replaces duplicate tags', () => {
  assert.equal(webLink(data), 'https://example.org/sale?a=5&utm_source=meta&utm_medium=cpc&utm_campaign=Open+%26+House#cta');
});
test('rejects invalid destinations', () => {
  for (const url of ['', 'javascript:alert(1)', 'ftp://example.org', 'bad host', 'https://']) {
    assert.equal(webLink({...data,url}), null);
  }
});
test('accepts local and international phone formats and encodes messages', () => {
  for (const phone of ['+62 895-3358-26505', '0895335826505']) {
    assert.equal(waLink(phone, 'Hai & halo!'), 'https://wa.me/62895335826505?text=Hai%20%26%20halo!');
  }
  assert.equal(waLink('08ab', 'Hello'), null);
  assert.equal(waLink('62895335826505', ''), 'https://wa.me/62895335826505');
});
