import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

export const authGuaerdGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  if (!localStorage.getItem('token')) {
    Swal.fire({
      title: 'Please Log In First',
      text: 'Redirecting to Login Page...',
      timer: 1500,
      icon: 'error',
      showConfirmButton: false,
    }).then(() => {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    });
    return false;
  }

  return true;
};
