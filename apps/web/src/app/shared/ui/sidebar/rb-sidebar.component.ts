import { CommonModule } from '@angular/common';
import { Component, HostListener, ViewEncapsulation, inject, input } from '@angular/core';
import { IconComponent } from '../icon.component';
import { SidebarService } from './sidebar.service';

@Component({
  selector: 'rb-sidebar-provider',
  standalone: true,
  imports: [CommonModule],
  providers: [SidebarService],
  encapsulation: ViewEncapsulation.None,
  styleUrl: './sidebar.css',
  host: {
    'data-slot': 'sidebar-wrapper',
    '[attr.data-state]': 'sidebar.state()',
    '[attr.data-mobile]': "sidebar.isMobile() ? 'true' : 'false'",
    '[attr.data-open-mobile]': "sidebar.openMobile() ? 'true' : 'false'",
    class: 'rb-sidebar-wrapper',
  },
  template: `<ng-content />`,
})
export class SidebarProviderComponent {
  readonly sidebar = inject(SidebarService);
}

@Component({
  selector: 'rb-sidebar',
  standalone: true,
  imports: [CommonModule, IconComponent],
  host: {
    'data-slot': 'sidebar',
    '[attr.data-state]': 'sidebar.state()',
    '[attr.data-collapsible]': "sidebar.isMobile() ? 'offcanvas' : (sidebar.open() ? '' : collapsible())",
    '[attr.data-variant]': 'variant()',
    '[attr.data-side]': "'left'",
    class: 'rb-sidebar-root',
  },
  template: `
    @if (sidebar.isMobile() && sidebar.openMobile()) {
      <div
        class="rb-sidebar-backdrop"
        data-slot="sidebar-backdrop"
        aria-hidden="true"
        (click)="sidebar.closeMobile()"
      ></div>
    }

    <div class="rb-sidebar-gap" data-slot="sidebar-gap" aria-hidden="true"></div>

    <aside
      class="rb-sidebar-container"
      data-slot="sidebar-container"
      [attr.aria-label]="ariaLabel()"
      [attr.data-state]="sidebar.state()"
    >
      <div class="rb-sidebar-inner" data-slot="sidebar-inner">
        @if (sidebar.isMobile()) {
          <button
            type="button"
            class="rb-sidebar-mobile-close"
            [attr.aria-label]="closeLabel()"
            (click)="sidebar.closeMobile()"
          >
            <rb-icon name="close" [size]="18" />
          </button>
        }
        <ng-content />
      </div>
      <ng-content select="rb-sidebar-rail" />
    </aside>
  `,
})
export class SidebarComponent {
  readonly sidebar = inject(SidebarService);
  readonly variant = input<'inset' | 'sidebar' | 'floating'>('inset');
  readonly collapsible = input<'icon' | 'offcanvas' | 'none'>('icon');
  readonly ariaLabel = input('Sidebar navigation');
  readonly closeLabel = input('Close menu');
}

@Component({
  selector: 'rb-sidebar-header',
  standalone: true,
  host: { 'data-slot': 'sidebar-header', class: 'rb-sidebar-header' },
  template: `<ng-content />`,
})
export class SidebarHeaderComponent {}

@Component({
  selector: 'rb-sidebar-content',
  standalone: true,
  host: { 'data-slot': 'sidebar-content', class: 'rb-sidebar-content' },
  template: `<ng-content />`,
})
export class SidebarContentComponent {
  private readonly sidebar = inject(SidebarService);

  @HostListener('click', ['$event'])
  closeAfterNavigation(event: MouseEvent): void {
    if ((event.target as HTMLElement | null)?.closest('a')) this.sidebar.closeMobile();
  }
}

@Component({
  selector: 'rb-sidebar-menu',
  standalone: true,
  host: { 'data-slot': 'sidebar-menu', class: 'rb-sidebar-menu' },
  template: `<ng-content />`,
})
export class SidebarMenuComponent {}

@Component({
  selector: 'rb-sidebar-group',
  standalone: true,
  host: { 'data-slot': 'sidebar-group', class: 'rb-sidebar-group' },
  template: `<ng-content />`,
})
export class SidebarGroupComponent {}

@Component({
  selector: 'rb-sidebar-group-label',
  standalone: true,
  host: { 'data-slot': 'sidebar-group-label', class: 'rb-sidebar-group-label' },
  template: `<ng-content />`,
})
export class SidebarGroupLabelComponent {}

@Component({
  selector: 'rb-sidebar-footer',
  standalone: true,
  host: { 'data-slot': 'sidebar-footer', class: 'rb-sidebar-footer' },
  template: `<ng-content />`,
})
export class SidebarFooterComponent {
  private readonly sidebar = inject(SidebarService);

  @HostListener('click', ['$event'])
  closeAfterAction(event: MouseEvent): void {
    if ((event.target as HTMLElement | null)?.closest('button, a')) this.sidebar.closeMobile();
  }
}

@Component({
  selector: 'rb-sidebar-rail',
  standalone: true,
  template: `
    <button
      type="button"
      data-slot="sidebar-rail"
      class="rb-sidebar-rail"
      [attr.aria-label]="label()"
      [title]="label()"
      (click)="sidebar.toggleSidebar()"
    ></button>
  `,
})
export class SidebarRailComponent {
  readonly sidebar = inject(SidebarService);
  readonly label = input('Toggle sidebar');
}

@Component({
  selector: 'rb-sidebar-inset',
  standalone: true,
  host: { 'data-slot': 'sidebar-inset', class: 'rb-sidebar-inset' },
  template: `<ng-content />`,
})
export class SidebarInsetComponent {}

@Component({
  selector: 'rb-sidebar-trigger',
  standalone: true,
  imports: [IconComponent],
  template: `
    <button
      type="button"
      data-slot="sidebar-trigger"
      class="rb-sidebar-trigger"
      [attr.aria-label]="label()"
      [attr.aria-expanded]="sidebar.isMobile() ? sidebar.openMobile() : sidebar.open()"
      [title]="label() + ' (⌘/Ctrl+B)'"
      (click)="sidebar.toggleSidebar()"
    >
      <rb-icon name="panelLeft" [size]="18" />
    </button>
  `,
})
export class SidebarTriggerComponent {
  readonly sidebar = inject(SidebarService);
  readonly label = input('Toggle sidebar');
}
