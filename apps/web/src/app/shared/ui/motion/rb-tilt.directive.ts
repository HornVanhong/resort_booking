import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

@Directive({
  selector: '[rbTilt]',
  host: {
    '[attr.data-rb-tilt]': "''",
  },
})
export class TiltDirective {
  readonly maxTilt = input(2.4);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' || reducedMotion()) return;
    const el = this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * this.maxTilt() * 2;
    const rotateX = (0.5 - py) * this.maxTilt() * 2;
    el.style.setProperty('--rb-rx', `${rotateX.toFixed(2)}deg`);
    el.style.setProperty('--rb-ry', `${rotateY.toFixed(2)}deg`);
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    const el = this.host.nativeElement;
    el.style.setProperty('--rb-rx', '0deg');
    el.style.setProperty('--rb-ry', '0deg');
  }
}
