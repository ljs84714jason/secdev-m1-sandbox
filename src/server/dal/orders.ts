import { requireSession } from '../session'

export type Status = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
export type Order = { id: string; tenantId: string; status: Status; total: number }

const NEXT: Record<Status, Status[]> = {
  pending: ['paid', 'cancelled'],
  paid: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

const orders = new Map<string, Order>()

export function canTransition(from: Status, to: Status): boolean {
  return NEXT[from].includes(to)
}

export async function getOrder(id: string): Promise<Order | undefined> {
  const s = await requireSession()
  const order = orders.get(id)
  return order && order.tenantId === s.tenantId ? order : undefined
}

export async function updateOrderStatus(id: string, status: Status): Promise<void> {
  const order = await getOrder(id)
  if (!order) throw new Error('not found')
  if (!canTransition(order.status, status)) throw new Error('status change is not allowed')
  order.status = status
}

export async function setNote(id: string, note: string): Promise<void> {
  const order = orders.get(id) as (Order & { note?: string }) | undefined
  if (!order) throw new Error('not found')
  order.note = note
}
