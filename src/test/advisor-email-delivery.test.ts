import { readFileSync } from 'node:fs';
import { transpileModule, ModuleKind } from 'typescript';
import { describe, expect, it, vi } from 'vitest';

const source = readFileSync('supabase/functions/investor-advisor/index.ts', 'utf8');
const helper = source.slice(source.indexOf('async function notifyEnquiry'), source.indexOf('// Only a verified'));
const javascript = transpileModule(helper, { compilerOptions: { module: ModuleKind.None } }).outputText;
const makeNotify = (send: ReturnType<typeof vi.fn>, update: ReturnType<typeof vi.fn>) =>
  new Function('sendTemplateEmail', 'updateEnquiry', `${javascript}; return notifyEnquiry;`)(send, update);

describe('AI Advisor enquiry email independence', () => {
  it('emails every newly saved enquiry before optional signed-in AI processing', () => {
    const call = source.indexOf('const notification = await notifyEnquiry');
    const signInGate = source.indexOf('if (!(await hasSignedInUser(req)))');
    expect(call).toBeGreaterThan(source.indexOf('if (!saved) return json'));
    expect(call).toBeLessThan(signInGate);
    expect(signInGate).toBeLessThan(source.indexOf('const apiKey = Deno.env.get'));
    expect(call).toBeLessThan(source.indexOf('const result = streamText'));
  });
  it('returns the actual owner-email outcome to signed-out visitors without running AI', () => {
    const signedOutBranch = source.slice(
      source.indexOf('if (!(await hasSignedInUser(req)))'),
      source.indexOf('const apiKey = Deno.env.get'),
    );
    expect(signedOutBranch).toContain('enquirySent: notification.sent');
    expect(signedOutBranch).toContain('deliveryError: notification.reason');
    expect(signedOutBranch).toContain('aiSkipped: true');
  });
  it('sends one fixed-recipient notification and records delivery independently of AI', async () => {
    const send = vi.fn().mockResolvedValue({ sent: true });
    const update = vi.fn().mockResolvedValue(true);
    expect(await makeNotify(send, update)('test-id', { email: 'sender@example.com' })).toEqual({ sent: true, reason: null });
    expect(send).toHaveBeenCalledExactlyOnceWith('investor-enquiry', 'contact@technophilesafrica.com', expect.objectContaining({ idempotencyKey: 'investor-enquiry-test-id', replyTo: 'sender@example.com' }));
    expect(update).toHaveBeenCalledWith('test-id', expect.objectContaining({ enquiry_sent: true, delivery_error: null }));
  });
  it('records suppression without retrying or claiming a sent email', async () => {
    const send = vi.fn().mockResolvedValue({ sent: false, reason: 'recipient_suppressed' });
    const update = vi.fn().mockResolvedValue(true);
    expect((await makeNotify(send, update)('blocked', {})).sent).toBe(false);
    expect(send).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledWith('blocked', expect.objectContaining({ enquiry_sent: false }));
  });
  it('records send failures while retaining the saved enquiry', async () => {
    const send = vi.fn().mockRejectedValue(new Error('delivery failed'));
    const update = vi.fn().mockResolvedValue(true);
    expect((await makeNotify(send, update)('failed', {})).sent).toBe(false);
    expect(update).toHaveBeenCalledWith('failed', expect.objectContaining({ enquiry_sent: false, delivery_error: expect.any(String) }));
  });
});