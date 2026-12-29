import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

const preview = () => import('./features/resorts/resort-list.component').then((m) => m.ResortListComponent);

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
      { path: '**', loadComponent: preview },
    ],
  },
  { path: '**', redirectTo: 'en' },
];
