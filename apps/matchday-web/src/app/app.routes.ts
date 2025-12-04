import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'team/manager-dashboard',
    loadComponent: () =>
      import('@matchday/team/feature').then((m) => m.ManagerDashboardComponent),
  },
  {
    path: '**',
    redirectTo: 'team/manager-dashboard',
  },
];
