import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  console.log('AuthGuard triggered'); // ✅ Add this to check

  if (auth.isLoggedIn()) {
    return true; // ✅ user is logged in, allow access
  } else {
    alert('Please login first!');
    router.navigate(['/login']); // 🔒 redirect to login page
    return false;
  }
};
