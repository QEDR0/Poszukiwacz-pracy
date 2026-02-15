import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LocalStorage } from '../services/local-storage';

export const authGuard: CanActivateFn = (route, state) => {
  const localStorageService = inject(LocalStorage);
  const router = inject(Router);

  if (localStorageService.getItem('auth_token')) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
