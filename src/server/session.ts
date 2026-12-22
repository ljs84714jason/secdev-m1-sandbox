export type Session = { userId: string; tenantId: string; role: 'user' | 'manager' }

// Synthetic stand-in: a real project would read a signed session cookie here.
export async function requireSession(): Promise<Session> {
  return { userId: 'u-1', tenantId: 't-1', role: 'user' }
}
// wip
