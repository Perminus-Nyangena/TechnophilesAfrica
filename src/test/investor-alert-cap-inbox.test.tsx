import { render, screen, fireEvent } from '@testing-library/react';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { it, expect, vi } from 'vitest';
import InvestorAlertsInbox from '@/components/InvestorAlertsInbox';

const { invoke, from } = vi.hoisted(() => ({ invoke: vi.fn(), from: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({supabase:{from,functions:{invoke}}}));
it('explains the shared hourly limit and shows a readable blocked-send notice', async () => {
  const query = {select:()=>query,order:()=>query,limit:()=>query,then:(resolve:(v:unknown)=>unknown)=>Promise.resolve({data:[]}).then(resolve)};
  from.mockReturnValue(query);
  invoke.mockResolvedValueOnce({data:{id:'test'}}).mockResolvedValueOnce({data:{subject:'Test opportunity',body:'Approved facts',recipients:1,preview_token:'test'}})
    .mockResolvedValueOnce({error:new FunctionsHttpError(new Response(JSON.stringify({error:'One investor alert campaign per rolling hour is allowed across all owner accounts. Try again in 30 minutes; preview the alert again before sending.'}),{status:429}))});
  render(<InvestorAlertsInbox/>);
  expect(screen.getByText(/One campaign per rolling hour across all owner accounts/)).toBeVisible();
  fireEvent.change(screen.getByLabelText('Opportunity title'),{target:{value:'Test opportunity'}});
  fireEvent.change(screen.getByLabelText('Approved facts and plans'),{target:{value:'Approved facts and plans for investors'}});
  fireEvent.click(screen.getAllByRole('checkbox')[0]);
  fireEvent.click(screen.getByRole('button',{name:'Save draft & preview'}));
  fireEvent.click(await screen.findByRole('button',{name:'Approve & send to matching investors'}));
  expect(await screen.findByRole('status')).toHaveTextContent('Try again in 30 minutes');
  expect(screen.getByRole('button',{name:'Approve & send to matching investors'})).toBeVisible();
});