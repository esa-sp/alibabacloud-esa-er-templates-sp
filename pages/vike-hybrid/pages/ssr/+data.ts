import { randomUUID } from 'node:crypto';
import type { PageContextServer } from 'vike/types';

const INTERESTING_HEADERS = [
  'host',
  'user-agent',
  'accept',
  'accept-language',
  'x-forwarded-proto',
  'x-forwarded-host',
  'x-real-ip',
];

interface EsaEdgeCtx {
  hostname?: string;
  protocol?: string;
  clientAddress?: string;
  traceId?: string;
}

export async function data(pageContext: PageContextServer) {
  const url = new URL(pageContext.urlOriginal, 'http://localhost');
  const name = (pageContext.urlParsed?.search?.name ?? url.searchParams.get('name') ?? '').trim();
  const rawHeaders = pageContext.headers ?? {};
  const esaCtx = (pageContext as unknown as { esa?: EsaEdgeCtx }).esa;

  const headers = INTERESTING_HEADERS.map((key) => ({
    name: key,
    value: rawHeaders[key] ?? '(not present)',
  }));

  return {
    renderedAt: new Date().toISOString(),
    requestId: randomUUID().slice(0, 12),
    name,
    url: pageContext.urlOriginal,
    nodeVersion: process.version,
    esaContext: {
      hostname: esaCtx?.hostname ?? rawHeaders['host'] ?? url.host,
      protocol: esaCtx?.protocol ?? rawHeaders['x-forwarded-proto'] ?? 'http',
      clientAddress: esaCtx?.clientAddress ?? rawHeaders['x-real-ip'] ?? '127.0.0.1',
      traceId: esaCtx?.traceId ?? '(none)',
    },
    headers,
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
