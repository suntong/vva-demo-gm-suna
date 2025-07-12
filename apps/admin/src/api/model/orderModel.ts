export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  orderDate: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  totalAmount: number;
}
