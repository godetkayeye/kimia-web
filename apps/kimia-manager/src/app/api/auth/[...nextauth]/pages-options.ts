import { routes } from '@core/config/routes';
import { PagesOptions } from 'next-auth';

export const pagesOptions: Partial<PagesOptions> = {
  signIn: routes.signIn,
  error: routes.signIn,
};

type Route = {
  path: string;
  permissions: string[];
};

export const selfRoutes: Route[] = [
  {
    path: '/app/self',
    permissions: [],
  },
  {
    path: '/app/projects',
    permissions: [],
  },
  {
    path: '/app/project/create',
    permissions: [],
  },
];

export const protectedRoutes: Route[] = [
  {
    path: '/app',
    permissions: [],
  },
  {
    path: '/app/executive',
    permissions: [],
  },
  {
    path: '/app/financial',
    permissions: [],
  },
  {
    path: '/app/analytics',
    permissions: [],
  },
  {
    path: '/app/logistics/:path*',
    permissions: [],
  },
  {
    path: '/app/tasks/:path*',
    permissions: [],
  },
  {
    path: '/app/financial/:path*',
    permissions: [],
  },
  {
    path: '/app/planning',
    permissions: [],
  },
];
