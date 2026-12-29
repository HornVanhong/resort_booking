import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

it('mounts the standalone app with a primary router outlet', async () => {
  TestBed.configureTestingModule({
    imports: [AppComponent],
    providers: [provideRouter(routes)],
  });

  const fixture = TestBed.createComponent(AppComponent);
  await fixture.whenStable();

  const outlet = fixture.debugElement.query(By.directive(RouterOutlet));
  expect(outlet.injector.get(RouterOutlet).name).toBe('primary');
});
