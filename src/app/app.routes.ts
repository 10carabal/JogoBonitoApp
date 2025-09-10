import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/guess-number/guess-number/guess-number.component').then(m => m.GuessNumberComponent)
  },
  {
    path: 'avatar',
    loadComponent: () => import('./pages/avatar/avatar/avatar.component').then(m => m.AvatarComponent)
  },
];
