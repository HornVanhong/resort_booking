import { Component } from '@angular/core';

@Component({
  selector: 'rb-badge',
  host: { class: 'inline-flex rounded-pill bg-white text-forest text-xs font-bold px-3 py-2' },
  template: '<ng-content />',
})
export class BadgeComponent {}
