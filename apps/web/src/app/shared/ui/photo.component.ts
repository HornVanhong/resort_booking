import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'rb-photo',
  host: { class: 'absolute inset-0 block overflow-hidden bg-forest' },
  template: ` @if (!failed()) {
      <picture>
        @if (mobileUrl()) {
          <source media="(max-width: 767px)" [srcset]="mobileUrl()!" />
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
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
    }
    :host-context(.group:hover) img {
      transform: scale(var(--photo-scale, 1.03));
    }
  `,
})
export class PhotoComponent {
  readonly url = input.required<string>();
  readonly alt = input.required<string>();
  readonly mobileUrl = input<string>();
  readonly hero = input(false);
  readonly failed = signal(false);
}
