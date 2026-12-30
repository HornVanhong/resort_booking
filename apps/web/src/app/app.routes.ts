import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

const preview = () => import('./features/resorts/resort-list.component').then((m) => m.ResortListComponent);
const publicPage = () => import('./features/public-page/public-page.component').then((m) => m.PublicPageComponent);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  {
    matcher: (segments) => {
      const [locale] = segments;
      return locale && ['en', 'km'].includes(locale.path)
        ? { consumed: [locale], posParams: { locale } }
        : null;
    },
    children: [
      { path: '', component: HomeComponent },
      { path: 'resorts', loadComponent: preview },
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
