import { redirect, type RouteObject } from 'react-router';

import NotFoundPage from '~/pages/not-found/not-found.page';

export const RoutePath = {
  HOME: '/',
  ACCOUNT: '/account',
  LOGIN: '/account/login',
  REGISTER: '/account/register',
} as const;

export const routesConfig: RouteObject[] = [
  {
    index: true,
    loader: () => redirect(RoutePath.ACCOUNT, 301),
  },
  {
    path: RoutePath.ACCOUNT,
    children: [
      {
        index: true,
        loader: () => redirect(RoutePath.LOGIN, 301),
      },
      {
        path: RoutePath.LOGIN,
        lazy: async () => ({ Component: (await import('~/pages/login/login.page')).default }),
      },
      {
        path: RoutePath.REGISTER,
        lazy: async () => ({ Component: (await import('~/pages/register/register.page')).default }),
      },
    ],
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
  // TODO: Добавить ErrorBoundary
] satisfies RouteObject[];
