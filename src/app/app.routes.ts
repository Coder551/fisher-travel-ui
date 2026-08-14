import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/planner/planner.page').then((m) => m.PlannerPage) },
  { path: 'privacy', loadComponent: () => import('./pages/privacy/privacy.page').then((m) => m.PrivacyPage) },
  { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./pages/admin/admin.page').then((m) => m.AdminPage) },
  { path: '**', redirectTo: '' },
];
