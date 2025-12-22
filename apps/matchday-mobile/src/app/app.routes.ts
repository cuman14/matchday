import { inject } from '@angular/core';
import { Route, Router } from '@angular/router';

const welcomeGuard = () => {
  const router = inject(Router);
  const welcomeShown = localStorage.getItem('welcomeShown');
  if (!welcomeShown) {
    return router.createUrlTree(['/welcome']);
  }
  return true;
};

export const appRoutes: Route[] = [
  {
    path: 'welcome',
    loadComponent: () =>
      import('./welcome/welcome.component').then((m) => m.WelcomeComponent),
  },
  {
    path: '',
    loadComponent: () =>
      import('@matchday/core/layout').then((m) => m.MobileShellComponent),
    canActivate: [welcomeGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@matchday/core/layout').then((m) => m.MobileLayoutComponent),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('@matchday/core/layout').then(
                (m) => m.MobilePageComponent
              ),
            children: [
              {
                path: 'home',
                loadComponent: () =>
                  import('@matchday/team/feature').then(
                    (m) => m.ManagerDashboardComponent
                  ),
              },
              {
                path: 'manager',
                loadComponent: () =>
                  import('@matchday/team/feature').then(
                    (m) => m.TeamRosterComponent
                  ),
              },
              {
                path: 'match/callup/:matchId',
                loadComponent: () =>
                  import('@matchday/match/feature').then(
                    (m) => m.CallupManagementComponent
                  ),
              },

              {
                path: '**',
                redirectTo: 'home',
              },
            ],
          },
        ],
      },
    ],
  },
];
