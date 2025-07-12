import { RouteRecordRaw } from 'vue-router';

export const demoRoutes: RouteRecordRaw[] = [
  {
    path: '/demo/product',
    name: 'ProductDemo',
    component: () => import('/@/views/demo/product/index.vue'),
    meta: {
      title: 'Product Management',
    },
  },
  {
    path: '/demo/order',
    name: 'OrderDemo',
    component: () => import('/@/views/demo/order/index.vue'),
    meta: {
      title: 'Order Management',
    },
  },
];
