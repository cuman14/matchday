import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { IconComponent } from '@matchday/shared/ui';
import { DesktopMenuComponent } from './desktop-menu.component';

/**
 * Desktop shell component.
 *
 * Provides the main layout structure for the desktop/web application
 * including the navigation bar and content area.
 */
@Component({
  selector: 'app-desktop-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, IconComponent, DesktopMenuComponent],
  template: `
    <nav
      class="bg-white fixed w-full z-20 top-0 start-0 border-b border-default border-gray-200"
    >
      <div
        class="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4"
      >
        <a
          routerLink="/"
          class="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <ui-icon
            name="ball-football"
            [size]="28"
            class="text-fg-brand"
          ></ui-icon>
          <span
            class="self-center text-xl text-heading font-semibold whitespace-nowrap"
          >
            Matchday
          </span>
        </a>

        <!-- Mobile menu button -->
        <button
          type="button"
          (click)="toggleMobileMenu()"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
          aria-label="Toggle navigation"
          [attr.aria-expanded]="mobileMenuOpen()"
        >
          <span class="sr-only">Open main menu</span>
          <ui-icon
            [name]="mobileMenuOpen() ? 'x' : 'menu-2'"
            [size]="24"
          ></ui-icon>
        </button>

        <!-- Desktop Navigation -->
        <div
          [class.hidden]="!mobileMenuOpen()"
          class="w-full md:block md:w-auto"
        >
          <app-desktop-menu />
        </div>
      </div>
    </nav>

    <!-- Main Content with padding to compensate for fixed navbar -->
    <main class="pt-20 m-auto max-w-1/2">
      <router-outlet></router-outlet>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesktopShellComponent {
  protected readonly mobileMenuOpen = signal(false);

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }
}
