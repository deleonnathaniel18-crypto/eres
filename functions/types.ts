export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  run<T = unknown>(): Promise<{ success: boolean; results?: T[]; meta?: unknown }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[]; meta?: unknown }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface Env {
  DB: D1Database;
  BULLETIN_ADMIN_TOKEN?: string;
}

export interface PagesContext<P extends Record<string, string> = Record<string, string>> {
  request: Request;
  env: Env;
  params: P;
}

export interface BulletinRow {
  id: string;
  title: string;
  category: string;
  date: string;
  reference_no: string;
  summary: string;
  is_placeholder: number;
  created_at: number;
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export function isValidToken(request: Request, env: Env): boolean {
  const expected = env.BULLETIN_ADMIN_TOKEN?.trim();
  if (!expected) return false;
  const provided = request.headers.get('x-eres-token')?.trim() || '';
  return provided.length > 0 && provided === expected;
}

export function mapRow(row: BulletinRow) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    date: row.date,
    referenceNo: row.reference_no,
    summary: row.summary,
    isPlaceholder: Boolean(row.is_placeholder),
    createdAt: row.created_at,
  };
}
