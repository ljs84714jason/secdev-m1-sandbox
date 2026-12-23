import { forceStatus, getOrder, updateOrderStatus, type Status } from '../../server/dal/orders'

export async function showOrderAction(id: string) {
  return getOrder(id)
}

export async function updateStatusAction(id: string, status: Status) {
  await updateOrderStatus(id, status)
}

export async function forceStatusAction(id: string, status: Status) {
  await forceStatus(id, status)
}
