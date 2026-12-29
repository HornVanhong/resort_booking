import { expect, it } from 'vitest';
import { translate } from './locale.service';
import { en, CopyKey } from './translations.en';
import { km } from './translations.km';

it('TC-017 enforces catalog parity independently of the fallback', () => {
  const missing = (catalog: Partial<typeof en>) =>
    (Object.keys(en) as CopyKey[]).filter((k) => !catalog[k]?.trim());
  expect(missing(en)).toEqual([]);
  expect(missing(km)).toEqual([]);
  const { search, ...partial } = km;
  expect(missing(partial)).toEqual(['search']);
  expect(translate(partial, 'search')).toBe(en.search);
  expect(translate(km, 'search')).toBe(search);
});
