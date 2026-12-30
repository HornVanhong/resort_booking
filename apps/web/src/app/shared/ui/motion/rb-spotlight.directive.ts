import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

@Directive({
  selector: '[rbSpotlight]',
  host: {
    '[attr.data-rb-spotlight]': "tone()",
  },
})
export class SpotlightDirective {
  readonly tone = input<'light' | 'dark'>('light');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch') return;
    const el = this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--rb-mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--rb-my', `${y.toFixed(1)}%`);
    el.style.setProperty('--rb-spot-opacity', '1');
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    this.host.nativeElement.style.setProperty('--rb-spot-opacity', '0');
  }
}
