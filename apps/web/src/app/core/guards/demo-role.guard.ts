import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { PortalDemoStateService } from '../services/portal-demo-state.service';

/** UX-only role gate for the local demo. It is not an authorization boundary. */
export const demoRoleGuard: CanActivateChildFn = (route, state) => {
  const requiredRole = route.data['portalRole'] as 'customer' | 'owner' | 'admin' | undefined;
  const screen = route.data['portalScreen'];
  if (!requiredRole || ['login', 'register', 'forgot', 'reset'].includes(String(screen))) return true;

  const session = inject(PortalDemoStateService).session();
  if (session?.role === requiredRole) return true;

  const router = inject(Router);
  const locale = state.url.startsWith('/km/') ? 'km' : 'en';
  return router.createUrlTree(['/', locale, 'account', 'login'], {
    queryParams: { returnUrl: state.url },
  });
};
