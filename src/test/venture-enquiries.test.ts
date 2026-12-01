import { describe, expect, it } from 'vitest';
import { filterVentureEnquiries } from '../lib/venture-enquiries';
describe('owner enquiry filters', () => {
  const rows = [{ id: 'a', venture: 'advisory' }, { id: 'f', venture: 'fundi-africa-foundation' }, { id: 'v', venture: 'agroevolution' }];
  it('includes Advisory enquiries in its filter', () => {
    expect(filterVentureEnquiries(rows, 'advisory').map(x => x.id)).toEqual(['a']);
  });
  it('includes Foundation enquiries in its filter', () => {
    expect(filterVentureEnquiries(rows, 'fundi-africa-foundation').map(x => x.id)).toEqual(['f']);
  });
});