import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationService } from '../../application/services/navigation.service';

/**
 * Desktop navigation menu component.
 *
 * Renders the navigation menu items from NavigationService
 * in a horizontal layout suitable for desktop/web.
 */
@Component({
  selector: 'app-desktop-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <ul
      class="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary"
    >
      @for (item of menuItems(); track item.id) {
      <li>
        <a
          [routerLink]="item.route"
          routerLinkActive="text-fg-brand bg-brand md:bg-transparent"
          class="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
        >
          {{ item.label }}
        </a>
      </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesktopMenuComponent {
  private readonly navigationService = inject(NavigationService);

  protected readonly menuItems = this.navigationService.getMenuItems();
}
