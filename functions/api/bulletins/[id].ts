import { isValidToken, jsonResponse, type PagesContext } from '../../types';

export async function onRequestPut({
  request,
  env,
  params,
}: PagesContext<{ id: string }>): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) is not configured.' }, 500);
  }
  if (!isValidToken(request, env)) {
    return jsonResponse({ error: 'Unauthorized: invalid bulletin token.' }, 401);
  }

  const id = params.id;
  if (!id) {
    return jsonResponse({ error: 'Bulletin ID is required.' }, 400);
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

  try {
    await env.DB.prepare(
      'UPDATE bulletins SET title = ?, category = ?, date = ?, reference_no = ?, summary = ?, is_placeholder = ? WHERE id = ?'
    )
      .bind(title, category, date, referenceNo, summary, isPlaceholder, id)
      .run();

    return jsonResponse({
      bulletin: {
        id,
        title,
        category,
        date,
        referenceNo,
        summary,
        isPlaceholder: Boolean(isPlaceholder),
      },
    });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Failed to update bulletin in D1.' },
      500
    );
  }
}

export async function onRequestDelete({
  request,
  env,
  params,
}: PagesContext<{ id: string }>): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) is not configured.' }, 500);
  }
  if (!isValidToken(request, env)) {
    return jsonResponse({ error: 'Unauthorized: invalid bulletin token.' }, 401);
  }

  const id = params.id;
  if (!id) {
    return jsonResponse({ error: 'Bulletin ID is required.' }, 400);
  }

  try {
    await env.DB.prepare('DELETE FROM bulletins WHERE id = ?').bind(id).run();
    return jsonResponse({ ok: true, id });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Failed to delete bulletin in D1.' },
      500
    );
  }
}
