import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { demoRoleGuard } from './core/guards/demo-role.guard';

const preview = () => import('./features/resorts/resort-list.component').then((m) => m.ResortListComponent);
const publicPage = () => import('./features/public-page/public-page.component').then((m) => m.PublicPageComponent);
const resortDetail = () => import('./features/resort-detail/resort-detail.component').then((m) => m.ResortDetailComponent);
const bookingFlow = () => import('./features/booking/booking-flow.component').then((m) => m.BookingFlowComponent);
const bookingConfirmation = () => import('./features/booking/booking-confirmation.component').then((m) => m.BookingConfirmationComponent);
const portalPage = () => import('./features/portal/portal.component').then((m) => m.PortalComponent);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  {
    matcher: (segments) => {
      const [locale] = segments;
      return locale && ['en', 'km'].includes(locale.path)
        ? { consumed: [locale], posParams: { locale } }
        : null;
    },
    canActivateChild: [demoRoleGuard],
    children: [
      { path: '', component: HomeComponent },
      { path: 'resorts', loadComponent: preview },
      { path: 'resorts/:slug', loadComponent: resortDetail },
      { path: 'bookings/new', loadComponent: bookingFlow },
      { path: 'bookings/preview/:reference', loadComponent: bookingConfirmation },
      { path: 'account', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'dashboard' } },
      { path: 'account/login', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'login' } },
      { path: 'account/register', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'register' } },
      { path: 'account/forgot-password', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'forgot' } },
      { path: 'account/reset-password', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'reset' } },
      { path: 'account/bookings', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'bookings' } },
      { path: 'account/bookings/:reference', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'booking-detail' } },
      { path: 'account/favorites', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'favorites' } },
      { path: 'account/profile', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'profile' } },
      { path: 'account/settings', loadComponent: portalPage, data: { portalRole: 'customer', portalScreen: 'settings' } },
      { path: 'owner', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'dashboard' } },
      { path: 'owner/resorts', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'resorts' } },
      { path: 'owner/resorts/new', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'resort-edit' } },
      { path: 'owner/resorts/:slug/edit', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'resort-edit' } },
      { path: 'owner/rooms', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'rooms' } },
      { path: 'owner/availability', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'availability' } },
      { path: 'owner/pricing', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'pricing' } },
      { path: 'owner/bookings', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'owner-bookings' } },
      { path: 'owner/analytics', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'analytics' } },
      { path: 'owner/settings', loadComponent: portalPage, data: { portalRole: 'owner', portalScreen: 'settings' } },
      { path: 'admin', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'dashboard' } },
      { path: 'admin/resorts/review', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'review-queue' } },
      { path: 'admin/resorts', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'resorts' } },
      { path: 'admin/users', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'users' } },
      { path: 'admin/bookings/:reference', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'admin-booking-detail' } },
      { path: 'admin/bookings', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'admin-bookings' } },
      { path: 'admin/reports', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'reports' } },
      { path: 'admin/categories', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'categories' } },
      { path: 'admin/activity', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'activity' } },
      { path: 'admin/settings', loadComponent: portalPage, data: { portalRole: 'admin', portalScreen: 'settings' } },
      { path: 'terms', loadComponent: publicPage },
      { path: 'privacy', loadComponent: publicPage },
      { path: 'bookings', loadComponent: publicPage },
      { path: 'cancel', loadComponent: publicPage },
      { path: 'how', loadComponent: publicPage },
      { path: 'faq', loadComponent: publicPage },
      { path: 'auth/login', loadComponent: publicPage },
      { path: 'auth/register', loadComponent: publicPage },
      { path: '**', redirectTo: '' },
    ],
  },
  { path: '**', redirectTo: 'en' },
];
