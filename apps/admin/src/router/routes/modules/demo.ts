import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/demo',
    name: 'Demo',
    meta: {
      title: 'Demo',
    },
    children: [
      {
        path: 'product',
        name: 'ProductDemo',
        component: () => import('/@/views/demo/product/index.vue'),
        meta: {
          title: 'Product Management',
        },
      },
      {
        path: 'order',
        name: 'OrderDemo',
        component: () => import('/@/views/demo/order/index.vue'),
        meta: {
          title: 'Order Management',
        },
      },
    ],
  },
];

export default routes;
