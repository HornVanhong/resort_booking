import { Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-forest-700',
  accent: 'bg-brass-300 text-forest-900 hover:bg-[#e8cfa0]',
  secondary: 'bg-secondary text-secondary-foreground border border-cream-200 hover:bg-cream-200/70',
  outline: 'bg-card text-forest border border-input hover:bg-secondary hover:text-forest',
  ghost: 'bg-transparent text-forest hover:bg-secondary hover:text-forest',
  destructive: 'bg-card text-destructive border border-destructive/40 hover:bg-status-danger-bg',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: '!px-4 !py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-[15px]',
};

@Component({
  selector: 'button[rb-button]',
  host: {
    '[class]': 'hostClasses()',
  },
  template: '<ng-content />',
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly fullWidth = input(false);

  protected readonly hostClasses = computed(() =>
    [
      'inline-flex items-center justify-center gap-2.5 rounded-pill font-bold whitespace-nowrap transition-colors rb-focus disabled:pointer-events-none disabled:opacity-50',
      variantClasses[this.variant()],
      sizeClasses[this.size()],
      this.fullWidth() ? 'w-full' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
