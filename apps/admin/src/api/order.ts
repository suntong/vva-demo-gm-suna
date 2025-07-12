import { requestClient as defHttp } from './request';
import { OrderItem } from "./model/orderModel";
export function getOrderList() {
  return defHttp.get<{ items: OrderItem[] }>({ url: "/mock/purchaseOrders.json" });
}
export function createOrder(data: OrderItem) {
  return defHttp.post<{ items: OrderItem[] }>({ url: "/mock/purchaseOrders.json", data });
}
export function updateOrder(id: number, data: OrderItem) {
  return defHttp.put<{ items: OrderItem[] }>({ url: `/mock/purchaseOrders.json/${id}`, data });
}
export function deleteOrder(id: number) {
  return defHttp.delete<{ items: OrderItem[] }>({ url: `/mock/purchaseOrders.json/${id}` });
}
