const invoices = new Map([
  ['1001', { id: '1001', ownerId: 'alice', amountInEuro: 120 }],
  ['1002', { id: '1002', ownerId: 'bob', amountInEuro: 950 }],
]);

function getInvoice(currentUserId, invoiceId) {
  const invoice = invoices.get(invoiceId);
  if (!invoice) {
    return { status: 404 };
  }
  return { status: 200, body: invoice };
}

module.exports = { getInvoice };
