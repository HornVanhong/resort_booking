import { Component, input } from '@angular/core';

@Component({
  selector: 'rb-separator',
  host: {
    '[attr.role]': "decorative() ? 'none' : 'separator'",
    '[attr.aria-orientation]': "decorative() ? null : orientation()",
    '[class]':
      "orientation() === 'vertical' ? 'inline-block w-px h-full min-h-4 bg-cream-200 shrink-0' : 'block h-px w-full bg-cream-200 shrink-0'",
  },
  template: '',
})
export class SeparatorComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly decorative = input(true);
}
