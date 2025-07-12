import { BasicColumn } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'id',
    width: 50,
  },
  {
    title: 'Product',
    dataIndex: 'productId',
    width: 100,
  },
  {
    title: 'Quantity',
    dataIndex: 'quantity',
    width: 80,
  },
  {
    title: 'Customer',
    dataIndex: 'customerName',
    width: 150,
  },
  {
    title: 'Order Date',
    dataIndex: 'orderDate',
    width: 120,
  },
  {
    title: 'Status',
    dataIndex: 'status',
    width: 100,
  },
  {
    title: 'Total',
    dataIndex: 'totalAmount',
    width: 100,
  },
];
