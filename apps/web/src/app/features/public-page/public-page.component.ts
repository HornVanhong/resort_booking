import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocaleService } from '../../core/i18n/locale.service';
import { CopyKey } from '../../core/i18n/translations.en';

const pages = ['terms', 'privacy', 'bookings', 'cancel', 'how', 'faq'] as const;
type PublicPageKey = (typeof pages)[number] | 'list' | 'ownerLogin' | 'login' | 'demo';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `<section class="page py-20 min-h-[60vh]"><div class="max-w-2xl mx-auto"><span class="eyebrow">{{ t('demo') }}</span><h1 class="my-6 !text-4xl">{{ t(title) }}</h1><p>{{ t('later') }}</p><a [routerLink]="['/', i.locale()]" class="pill mt-8">{{ t('back') }}</a></div></section>`,
})
export class PublicPageComponent {
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  private readonly route = inject(ActivatedRoute);
  readonly title: CopyKey = this.resolveTitle();

  private resolveTitle(): CopyKey {
    const path = this.route.snapshot.url.map((segment) => segment.path).join('/');
    if (path === 'auth/login') return this.route.snapshot.queryParamMap.get('role') === 'owner' ? 'ownerLogin' : 'login';
    if (path === 'auth/register') return 'list';
    return (pages.find((key) => key === path) ?? 'demo') as PublicPageKey;
  }
}
