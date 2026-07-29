import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ForgotPassword } from './features/auth/forgot-password/forgot-password';
import { ResetPassword } from './features/auth/reset-password/reset-password';
import { AppLayout } from './shared/layout/app-layout/app-layout';
import { Dashboard } from './features/dashboard/dashboard';
import { Interview } from './features/interview/interview';
import { Resume } from './features/resume/resume';
import { Reports } from './features/reports/reports';
import { Profile } from './features/profile/profile';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'forgot-password',
    component: ForgotPassword,
  },
  {
    path: 'reset-password',
    component: ResetPassword,
  },
  {
    path: '',
    component: AppLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'interview', component: Interview },
      { path: 'resume', component: Resume },
      { path: 'reports', component: Reports },
      { path: 'profile', component: Profile },
      { path: 'coding', component: Interview },
      { path: 'history', component: Reports },
      { path: 'settings', component: Profile },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];