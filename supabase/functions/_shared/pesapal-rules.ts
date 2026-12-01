export function matchesPesapalPayment(tx: Record<string, unknown>, row: { reference: string; amount: number; currency: string }): boolean {
  return Number(tx.status_code) === 1 && String(tx.payment_status_description).toUpperCase() === 'COMPLETED'
    && tx.merchant_reference === row.reference && tx.currency === row.currency
    && Number.isFinite(Number(tx.amount)) && Number(tx.amount) === row.amount;
}