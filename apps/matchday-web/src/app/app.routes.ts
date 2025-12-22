import { Route } from '@angular/router';
import { DesktopShellComponent } from '@matchday/core/layout';

export const appRoutes: Route[] = [
  {
    path: '',
    component: DesktopShellComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('@matchday/team/feature').then(
            (m) => m.ManagerDashboardComponent
          ),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./pages/search/search.component').then(
            (m) => m.SearchComponent
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.component').then(
            (m) => m.ProfileComponent
          ),
      },
      {
        path: 'team/manager-dashboard',
        loadComponent: () =>
          import('@matchday/team/feature').then(
            (m) => m.ManagerDashboardComponent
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
        path: 'team/roster',
        loadComponent: () =>
          import('@matchday/team/feature').then((m) => m.TeamRosterComponent),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];
