import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { JobList } from './components/job-list/job-list';
import { JobDetails } from './components/job-details/job-details';
import { Favorites } from './components/favorites/favorites';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'jobs', component: JobList },
  { path: 'jobs/:id', component: JobDetails },
  { path: 'favorites', component: Favorites, canActivate: [authGuard] },
  { path: '', redirectTo: '/jobs', pathMatch: 'full' }
];
