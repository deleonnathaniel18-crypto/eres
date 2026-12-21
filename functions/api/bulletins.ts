import {
  isValidToken,
  jsonResponse,
  mapRow,
  type BulletinRow,
  type PagesContext,
} from '../types';

export async function onRequestGet({ env }: PagesContext): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) is not configured.' }, 500);
  }

  try {
    const { results } = await env.DB.prepare(
      'SELECT id, title, category, date, reference_no, summary, is_placeholder, created_at FROM bulletins ORDER BY created_at DESC'
    ).all<BulletinRow>();

    return jsonResponse({ bulletins: (results || []).map(mapRow) });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Failed to load bulletins from D1.' },
      500
    );
  }
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) is not configured.' }, 500);
  }
  if (!isValidToken(request, env)) {
    return jsonResponse({ error: 'Unauthorized: invalid bulletin token.' }, 401);
  }

  let body: {
    title?: string;
    category?: string;
    date?: string;
    referenceNo?: string;
    summary?: string;
    isPlaceholder?: boolean;
  };

  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const title = body.title?.trim() || '';
  const category = body.category?.trim() || 'DepEd Memo';
  const date = body.date?.trim() || '';
  const referenceNo = body.referenceNo?.trim() || 'ERES-BULLETIN';
  const summary = body.summary?.trim() || '';
  const isPlaceholder = body.isPlaceholder ? 1 : 0;

  if (!title || !date || !summary) {
    return jsonResponse({ error: 'Title, date, and summary are required.' }, 400);
  }

  const id = `adv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const createdAt = Date.now();

  try {
    await env.DB.prepare(
      'INSERT INTO bulletins (id, title, category, date, reference_no, summary, is_placeholder, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
      .bind(id, title, category, date, referenceNo, summary, isPlaceholder, createdAt)
      .run();

    return jsonResponse(
      {
        bulletin: {
          id,
          title,
          category,
          date,
          referenceNo,
          summary,
          isPlaceholder: Boolean(isPlaceholder),
          createdAt,
        },
      },
      201
    );
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Failed to create bulletin in D1.' },
      500
    );
  }
}
