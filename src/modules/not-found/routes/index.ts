import { LayoutName } from '@/shared/constants/layout-name';
import { RouteName } from '@/shared/constants/route-name';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/:pathMatch(.*)*', // anything no other route matches
    name: RouteName.NOT_FOUND,
    meta: {
      layout: LayoutName.NO_LAYOUT,
    },
    component: () => import('../views/not-found-page.vue'),
  },
];

export default routes;
