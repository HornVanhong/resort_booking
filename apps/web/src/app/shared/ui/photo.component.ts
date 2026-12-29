import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'rb-photo',
  host: { class: 'absolute inset-0 block overflow-hidden bg-forest' },
  template: ` @if (!failed()) {
      <picture>
        @if (hero()) {
          <source media="(max-width: 767px)" srcset="assets/images/hero-mobile.jpg" />
        }
        <img
          class="h-full w-full object-cover"
          [src]="url()"
          [alt]="alt()"
          (error)="failed.set(true)"
          [attr.loading]="hero() ? 'eager' : 'lazy'"
          [attr.fetchpriority]="hero() ? 'high' : 'auto'"
        />
      </picture>
    } @else {
      <span class="sr-only" role="img" [attr.aria-label]="alt()"></span>
    }`,
  styles: `
    img {
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    :host-context(.group:hover) img {
      transform: scale(1.04);
    }
  `,
})
export class PhotoComponent {
  readonly url = input.required<string>();
  readonly alt = input.required<string>();
  readonly hero = input(false);
  readonly failed = signal(false);
}
