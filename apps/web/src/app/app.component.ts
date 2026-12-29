import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocaleService } from './core/i18n/locale.service';
import { HeaderComponent } from './shared/ui/header/rb-header.component';
import { FooterComponent } from './shared/ui/footer/rb-footer.component';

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
    <rb-header />
    <main id="main" #main tabindex="-1"><router-outlet /></main>
    <rb-footer />
  `,
})
export class AppComponent {
  readonly t = inject(LocaleService).t;
}
