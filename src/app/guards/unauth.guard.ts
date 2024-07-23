import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";

export const UnauthGuard: CanActivateFn = () => {

  const router = inject(Router);

  if (localStorage.getItem('token')) {

    router.navigate(['/']);
    return false;
  };
  return true;
}
