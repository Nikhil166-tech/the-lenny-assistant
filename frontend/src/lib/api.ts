import { HealthStatus, Session, Message } from '../types';

function normalizeApiBase(rawValue: string | undefined): string {
  const raw = (rawValue || '').trim().replace(/\/+$/, '');
  if (!raw) return '';

  const withProtocol = /^https?:\/\//i.test(raw)
    ? raw
    : `${/^localhost(:|$)|^127\.0\.0\.1(:|$)/i.test(raw) ? 'http' : 'https'}://${raw}`;
  return withProtocol.replace(/\/api\/?$/, '');
}

const API_ROOT = normalizeApiBase(import.meta.env.VITE_API_URL as string | undefined);
export const API_BASE = API_ROOT ? `${API_ROOT}/api` : '/api';

export async function fetchHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error(`Health probe failed: ${res.status}`);
  return res.json();
}

export async function fetchSessions(): Promise<Session[]> {
  const res = await fetch(`${API_BASE}/sessions`);
  if (!res.ok) throw new Error(`Failed fetching sessions: ${res.status}`);
  return res.json();
}

export async function createSession(title: string = 'New Growth Session'): Promise<Session> {
  const res = await fetch(`${API_BASE}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`Failed creating session: ${res.status}`);
  return res.json();
}

export async function deleteSession(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/sessions/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Failed deleting session: ${res.status}`);
}

export async function fetchSessionMessages(sessionId: string): Promise<Message[]> {
  const res = await fetch(`${API_BASE}/sessions/${sessionId}/messages`);
  if (!res.ok) throw new Error(`Failed fetching messages: ${res.status}`);
  return res.json();
}
