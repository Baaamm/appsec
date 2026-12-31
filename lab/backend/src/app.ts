import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { getInvoice } from './invoices.ts';

// Erfundene Demo-Tokens für das Lab. Später ersetzt Keycloak diesen Teil.
const usersByDemoToken = new Map([
  ['alice-demo-token', 'alice'],
  ['bob-demo-token', 'bob'],
]);

function findCurrentUser(request: IncomingMessage): string | undefined {
  const token = (request.headers.authorization ?? '').replace('Bearer ', '');
  return usersByDemoToken.get(token);
}

function sendJson(response: ServerResponse, status: number, body?: unknown): void {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body ?? {}));
}

function handleRequest(request: IncomingMessage, response: ServerResponse): void {
  if (request.url === '/api/health') {
    return sendJson(response, 200, { status: 'ok' });
  }
  const currentUserId = findCurrentUser(request);
  if (!currentUserId) {
    return sendJson(response, 401);
  }
  const invoiceMatch = request.url?.match(/^\/api\/invoices\/(\d+)$/);
  if (!invoiceMatch) {
    return sendJson(response, 404);
  }
  const result = getInvoice(currentUserId, invoiceMatch[1]);
  return sendJson(response, result.status, result.body);
}

export function createApp() {
  return createServer(handleRequest);
}
