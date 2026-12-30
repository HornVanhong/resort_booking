import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../core/i18n/locale.service';
import { Category } from '../../core/models/marketplace.models';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { CategoryRailComponent } from '../../shared/ui/category-rail/rb-category-rail.component';
import { ResortCardComponent } from '../../shared/ui/resort-card/rb-resort-card.component';
import { SearchBarComponent } from '../../shared/ui/search-bar/rb-search-bar.component';
import { IconComponent } from '../../shared/ui/icon.component';
import { PhotoComponent } from '../../shared/ui/photo.component';
import { RevealDirective } from '../../shared/ui/motion/rb-reveal.directive';
import { SpotlightDirective } from '../../shared/ui/motion/rb-spotlight.directive';
import { TiltDirective } from '../../shared/ui/motion/rb-tilt.directive';

@Component({
  selector: 'rb-home',
  imports: [
    RouterLink,
    SearchBarComponent,
    CategoryRailComponent,
    ResortCardComponent,
    IconComponent,
    PhotoComponent,
    RevealDirective,
    SpotlightDirective,
    TiltDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  readonly market = inject(MockMarketplaceService);
  readonly active = signal<Category>('all');
  readonly filtered = computed(() =>
    this.market.resorts.filter((r) => this.active() === 'all' || r.categories.includes(this.active())),
  );
  readonly pillars = [
    ['verify', 'verifyText'],
    ['price', 'priceText'],
    ['pay', 'payText'],
    ['instant', 'instantText'],
  ] as const;
}
