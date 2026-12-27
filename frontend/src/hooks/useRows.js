import { useEffect, useState } from 'react';
import api from '../services/api.js';

const key = p => 'st_cache:' + p;
const read = p => { try { const x = JSON.parse(localStorage.getItem(key(p))); return Array.isArray(x) ? x : null; } catch { return null; } };
export const load = p => api.get(p).then(r => { try { localStorage.setItem(key(p), JSON.stringify(r.data)); } catch {} return r.data; });

// Shows saved (or fallback) data at once, then refreshes from the server.
export function useRows(path, fallback) {
  const [d, setD] = useState(() => read(path) || fallback || []);
  const [loading, setL] = useState(!d.length);
  const [error, setE] = useState('');
  useEffect(() => {
    load(path).then(setD)
      .catch(() => { if (!d.length) setE('Information is temporarily unavailable. Please call or WhatsApp us.'); })
      .finally(() => setL(false));
  }, [path]);
  return { d, loading, error };
}
