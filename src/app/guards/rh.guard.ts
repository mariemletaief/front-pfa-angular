import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const rhGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const role = localStorage.getItem('role');

  if (role === 'rh') {
    return true;
  }

  // ⚡ Déplacer l'alert dans setTimeout pour éviter conflit avec la navigation
  setTimeout(() => alert('Accès refusé : réservé au RH'));
  router.navigate(['/login']);
  return false;
};
