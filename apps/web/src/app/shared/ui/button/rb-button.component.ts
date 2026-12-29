import { Component, input } from '@angular/core';

@Component({
  selector: 'button[rb-button]',
  host: { class: 'pill rb-focus', '[class.accent]': "variant()==='accent'", '[class.w-full]': 'fullWidth()' },
  template: '<ng-content />',
})
export class ButtonComponent {
  readonly variant = input<'primary' | 'accent'>('primary');
  readonly fullWidth = input(false);
}
