import { Component, computed, input } from '@angular/core';

export type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'warning'
  | 'info'
  | 'destructive';

const badgeClasses: Record<BadgeVariant, string> = {
  default: 'bg-card text-forest border-cream-200',
  secondary: 'bg-secondary text-secondary-foreground border-cream-200',
  outline: 'bg-transparent text-forest border-input',
  success: 'bg-status-success-bg text-status-success border-status-success/15',
  warning: 'bg-status-warning-bg text-status-warning border-status-warning/20',
  info: 'bg-status-info-bg text-status-info border-status-info/20',
  destructive: 'bg-status-danger-bg text-status-danger border-status-danger/20',
};

@Component({
  selector: 'rb-badge',
  host: {
    '[class]': 'hostClasses()',
  },
  template: '<ng-content />',
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');

  protected readonly hostClasses = computed(
    () =>
      `inline-flex items-center gap-1.5 rounded-pill border text-xs font-bold px-3 py-1.5 leading-snug transition-colors ${badgeClasses[this.variant()]}`,
  );
}
