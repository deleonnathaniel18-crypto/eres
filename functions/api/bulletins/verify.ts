import { isValidToken, jsonResponse, type PagesContext } from '../../types';

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  if (!isValidToken(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid token code.' }, 401);
  }
  return jsonResponse({ ok: true });
}
