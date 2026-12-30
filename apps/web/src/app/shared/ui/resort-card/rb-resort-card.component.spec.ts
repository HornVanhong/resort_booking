import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expect, it } from 'vitest';
import { MockMarketplaceService } from '../../../core/services/mock-marketplace.service';
import { ResortCardComponent } from './rb-resort-card.component';

it('TC-015 toggles the heart fill and pressed state for one card only', () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const data = TestBed.inject(MockMarketplaceService);
  const cards = data.resorts.slice(0, 2).map((item) => {
    const fixture = TestBed.createComponent(ResortCardComponent);
    fixture.componentRef.setInput('resort', item);
    fixture.componentInstance.toggle.subscribe((id) => {
      data.toggle(id);
      fixture.componentRef.setInput('saved', data.saved().has(id));
      fixture.detectChanges();
    });
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('button') as HTMLButtonElement;
  });
  const check = (button: HTMLButtonElement, active: boolean) => {
    expect(button.getAttribute('aria-pressed')).toBe(String(active));
    expect(button.querySelector('svg')?.getAttribute('fill')).toBe(active ? 'currentColor' : 'none');
  };
  check(cards[0], false);
  cards[0].click();
  check(cards[0], true);
  check(cards[1], false);
  cards[0].click();
  check(cards[0], false);
});
