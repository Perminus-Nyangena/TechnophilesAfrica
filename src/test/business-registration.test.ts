import { describe, expect, it } from 'vitest';
import { ventureShared } from '@/data/ventures';

describe('Owner-confirmed business registration', () => {
  it('records Kenyan legal registration independently of venture operating status', () => {
    expect(ventureShared.businessRegistration).toEqual({ status: 'registered', country: 'Kenya' });
  });
});