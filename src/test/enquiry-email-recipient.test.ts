import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('enquiry owner notifications', () => {
  it.each(['site-enquiry', 'investor-enquiry'])('%s is fixed to the contact inbox', (template) => {
    const source = readFileSync(`supabase/functions/_shared/transactional-email-templates/${template}.tsx`, 'utf8');
    expect(source).toContain("to: 'contact@technophilesafrica.com'");
    expect(source).not.toContain("to: 'perminus@technophilesafrica.com'");
  });
});
