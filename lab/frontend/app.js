async function loadInvoice() {
  const token = document.getElementById('user-token').value;
  const invoiceId = document.getElementById('invoice-id').value;
  const response = await fetch(`/api/invoices/${encodeURIComponent(invoiceId)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const invoice = await response.json();
  // textContent statt innerHTML: Daten werden nie als HTML ausgeführt.
  document.getElementById('result').textContent = `${response.status} ${JSON.stringify(invoice)}`;
}

document.getElementById('load-invoice').addEventListener('click', loadInvoice);
