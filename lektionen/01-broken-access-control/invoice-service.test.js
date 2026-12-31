const test = require('node:test');
const assert = require('node:assert');
const { getInvoice } = require('./invoice-service');

test('Alice sieht ihre eigene Rechnung', () => {
  const response = getInvoice('alice', '1001');
  assert.strictEqual(response.status, 200);
});

test('Alice sieht die Rechnung von Bob nicht', () => {
  const response = getInvoice('alice', '1002');
  assert.strictEqual(response.status, 404);
});

test('Eine unbekannte Rechnung ergibt 404', () => {
  const response = getInvoice('alice', '9999');
  assert.strictEqual(response.status, 404);
});
