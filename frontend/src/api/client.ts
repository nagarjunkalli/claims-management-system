import { Claim, ClaimStatus, CreateClaimPayload } from '../types';

// Use relative /api path; Vite dev server will proxy to backend (configured in vite.config.ts).
// Can override by setting VITE_API_BASE_URL explicitly.
const API_BASE: string = (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
    } catch (_) { /* ignore */ }
    throw new Error(message);
  }
  return res.json();
}

export async function fetchClaims(status?: ClaimStatus): Promise<Claim[]> {
  const url = new URL(API_BASE + '/claims', window.location.origin);
  if (status) url.searchParams.set('status', status);
  const res = await fetch(url.pathname + url.search);
  return handle<Claim[]>(res);
}

export async function createClaim(payload: CreateClaimPayload): Promise<Claim> {
  const res = await fetch(API_BASE + '/claims', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handle<Claim>(res);
}

export async function updateClaim(id: number, payload: CreateClaimPayload): Promise<Claim> {
  const res = await fetch(`${API_BASE}/claims/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handle<Claim>(res);
}

export async function updateClaimStatus(id: number, status: ClaimStatus): Promise<Claim> {
  const res = await fetch(`${API_BASE}/claims/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  return handle<Claim>(res);
}

export async function deleteClaim(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/claims/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    await handle(res); // will throw
  }
}
