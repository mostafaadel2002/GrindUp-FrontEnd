import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth-service';

export const afterAdminCheckedGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (!authService.role) {
    authService.loadUserFromToken();
  }
  if (authService.role == 'Admin') {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
