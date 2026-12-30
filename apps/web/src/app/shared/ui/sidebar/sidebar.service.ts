import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';

const STORAGE_KEY = 'resortescape.sidebar-open';
const MOBILE_QUERY = '(max-width: 767px)';

@Injectable()
export class SidebarService {
  private readonly destroyRef = inject(DestroyRef);
  readonly isMobile = signal(this.detectMobile());
  readonly open = signal(this.readSavedState());
  readonly openMobile = signal(false);
  readonly state = computed<'expanded' | 'collapsed'>(() =>
    this.isMobile() ? (this.openMobile() ? 'expanded' : 'collapsed') : this.open() ? 'expanded' : 'collapsed',
  );
  readonly desktopCollapsed = computed(() => !this.isMobile() && !this.open());

  constructor() {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia(MOBILE_QUERY);
    const onMediaChange = (event: MediaQueryListEvent) => {
      this.isMobile.set(event.matches);
      if (!event.matches) this.openMobile.set(false);
    };
    mq.addEventListener('change', onMediaChange);

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        event.preventDefault();
        this.toggleSidebar();
      } else if (event.key === 'Escape' && this.openMobile()) {
        event.preventDefault();
        this.openMobile.set(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    this.destroyRef.onDestroy(() => {
      mq.removeEventListener('change', onMediaChange);
      window.removeEventListener('keydown', onKeyDown);
    });
  }

  toggleSidebar(): void {
    if (this.isMobile()) {
      this.openMobile.update((value) => !value);
      return;
    }
    this.setOpen(!this.open());
  }

  setOpen(value: boolean): void {
    this.open.set(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      /* Browser storage may be unavailable. */
    }
  }

  setOpenMobile(value: boolean): void {
    this.openMobile.set(value);
  }

  closeMobile(): void {
    if (this.openMobile()) this.openMobile.set(false);
  }

  private detectMobile(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_QUERY).matches;
  }

  private readSavedState(): boolean {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      /* Browser storage may be unavailable. */
    }
    return true;
  }
}
