import { useCallback, useEffect, useState } from 'react';
import { ADVISORIES, type Advisory } from './schoolData';

const STORAGE_KEY = 'eres_bulletins_v1';
const TOKEN_SESSION_KEY = 'eres_bulletin_token_v1';

export type SyncMode = 'loading' | 'd1' | 'local-fallback';

function loadLocalBulletins(): Advisory[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ADVISORIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ADVISORIES;
  } catch {
    return ADVISORIES;
  }
}

function saveLocalBulletins(items: Advisory[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSessionToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_SESSION_KEY) || '';
  } catch {
    return '';
  }
}

export function setSessionToken(token: string): void {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_SESSION_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function useBulletins() {
  const [bulletins, setBulletins] = useState<Advisory[]>(() => loadLocalBulletins());
  const [syncMode, setSyncMode] = useState<SyncMode>('loading');

  const fetchFromD1 = useCallback(async () => {
    try {
      const res = await fetch('/api/bulletins', { headers: { Accept: 'application/json' } });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Not a JSON API response');
      }
      const data = (await res.json()) as { bulletins?: Advisory[] };
      if (Array.isArray(data.bulletins)) {
        setBulletins(data.bulletins);
        setSyncMode('d1');
        return;
      }
      throw new Error('Invalid D1 response payload');
    } catch {
      setBulletins(loadLocalBulletins());
      setSyncMode('local-fallback');
    }
  }, []);

  useEffect(() => {
    void fetchFromD1();
  }, [fetchFromD1]);

  const verifyAdminToken = useCallback(
    async (token: string): Promise<{ ok: boolean; error?: string }> => {
      const clean = token.trim();
      if (!clean) return { ok: false, error: 'Please enter a token code.' };

      if (syncMode === 'd1') {
        const res = await fetch('/api/bulletins/verify', {
          method: 'POST',
          headers: { 'x-eres-token': clean },
        });
        if (!res.ok) {
          return { ok: false, error: 'Invalid token code. Please enter the authorized ERES token.' };
        }
        setSessionToken(clean);
        return { ok: true };
      }

      const localEnvToken = import.meta.env.VITE_BULLETIN_ADMIN_TOKEN?.trim();
      if (!localEnvToken) {
        return {
          ok: false,
          error:
            'Admin token is not configured for local preview. Set VITE_BULLETIN_ADMIN_TOKEN in .env.local or deploy on Cloudflare Pages with BULLETIN_ADMIN_TOKEN.',
        };
      }
      if (clean === localEnvToken) {
        setSessionToken(clean);
        return { ok: true };
      }
      return { ok: false, error: 'Invalid token code. Please enter the authorized ERES token.' };
    },
    [syncMode]
  );

  const addBulletin = useCallback(
    async (entry: Omit<Advisory, 'id'>): Promise<void> => {
      if (syncMode === 'd1') {
        const res = await fetch('/api/bulletins', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-eres-token': getSessionToken(),
          },
          body: JSON.stringify(entry),
        });
        const data = (await res.json()) as { bulletin?: Advisory; error?: string };
        if (!res.ok || !data.bulletin) {
          throw new Error(data.error || 'Failed to publish bulletin to D1.');
        }
        setBulletins((prev) => [data.bulletin!, ...prev]);
        return;
      }

      const newItem: Advisory = { ...entry, id: `adv-${Date.now()}` };
      setBulletins((prev) => {
        const next = [newItem, ...prev];
        saveLocalBulletins(next);
        return next;
      });
    },
    [syncMode]
  );

  const updateBulletin = useCallback(
    async (id: string, updates: Omit<Advisory, 'id'>): Promise<void> => {
      if (syncMode === 'd1') {
        const res = await fetch(`/api/bulletins/${encodeURIComponent(id)}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-eres-token': getSessionToken(),
          },
          body: JSON.stringify(updates),
        });
        const data = (await res.json()) as { bulletin?: Advisory; error?: string };
        if (!res.ok || !data.bulletin) {
          throw new Error(data.error || 'Failed to update bulletin in D1.');
        }
        setBulletins((prev) => prev.map((item) => (item.id === id ? data.bulletin! : item)));
        return;
      }

      setBulletins((prev) => {
        const next = prev.map((item) => (item.id === id ? { ...updates, id } : item));
        saveLocalBulletins(next);
        return next;
      });
    },
    [syncMode]
  );

  const deleteBulletin = useCallback(
    async (id: string): Promise<void> => {
      if (syncMode === 'd1') {
        const res = await fetch(`/api/bulletins/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { 'x-eres-token': getSessionToken() },
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Failed to delete bulletin from D1.');
        }
        setBulletins((prev) => prev.filter((item) => item.id !== id));
        return;
      }

      setBulletins((prev) => {
        const next = prev.filter((item) => item.id !== id);
        saveLocalBulletins(next);
        return next;
      });
    },
    [syncMode]
  );

  return {
    bulletins,
    syncMode,
    verifyAdminToken,
    addBulletin,
    updateBulletin,
    deleteBulletin,
  };
}
