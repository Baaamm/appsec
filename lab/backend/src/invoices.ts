export type Invoice = { id: string; ownerId: string; amountInEuro: number };
export type InvoiceResult = { status: number; body?: Invoice };

const invoices = new Map<string, Invoice>([
  ['1001', { id: '1001', ownerId: 'alice', amountInEuro: 120 }],
  ['1002', { id: '1002', ownerId: 'bob', amountInEuro: 950 }],
]);

// Absichtlich verwundbar (IDOR): Der Besitzer der Rechnung wird nicht geprüft.
export function getInvoice(currentUserId: string, invoiceId: string): InvoiceResult {
  const invoice = invoices.get(invoiceId);
  if (!invoice) {
    return { status: 404 };
  }
  return { status: 200, body: invoice };
}
