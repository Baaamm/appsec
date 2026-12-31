import assert from 'node:assert';
import { test } from 'node:test';
import { getInvoice } from '../src/invoices.ts';

test('Alice sieht ihre eigene Rechnung', () => {
  assert.strictEqual(getInvoice('alice', '1001').status, 200);
});

test('Eine unbekannte Rechnung ergibt 404', () => {
  assert.strictEqual(getInvoice('alice', '9999').status, 404);
});
