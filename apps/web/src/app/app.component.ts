import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { LocaleService } from './core/i18n/locale.service';
import { HeaderComponent } from './shared/ui/header/rb-header.component';
import { FooterComponent } from './shared/ui/footer/rb-footer.component';

const PORTAL_SHELL_RE = /^\/(en|km)\/(owner(\/.*)?|admin(\/.*)?|account(\/(bookings(\/.*)?|favorites|profile|settings))?)(\?.*|#.*)?$/;

@Component({
  selector: 'rb-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <a
      href="#main"
      (click)="$event.preventDefault(); main.focus()"
      class="sr-only focus:not-sr-only focus:fixed z-50 bg-white p-3"
      >{{ t('skip') }}</a
    >
    @if (!isPortalShell()) {
      <rb-header />
    }
    <main id="main" #main tabindex="-1"><router-outlet /></main>
    @if (!isPortalShell()) {
      <rb-footer />
    }
  `,
})
export class AppComponent {
  readonly t = inject(LocaleService).t;
  private readonly router = inject(Router);
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );
  readonly isPortalShell = computed(() => PORTAL_SHELL_RE.test(this.currentUrl().split('#')[0].split('?')[0]));
}
