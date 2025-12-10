import { Injectable, signal, Signal } from '@angular/core';
import { MENU_ITEMS } from '../../domain/constants/menu-items.constant';
import { MenuItem } from '../../domain/models/menu-item.model';

/**
 * Service for managing navigation menu items.
 *
 * This service provides access to the menu items and can be extended
 * to support dynamic menu items, user-specific menus, etc.
 *
 * @example
 * ```typescript
 * export class MenuComponent {
 *   private navigationService = inject(NavigationService);
 *   menuItems = this.navigationService.getMenuItems();
 * }
 * ```
 */
@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly menuItems = signal<MenuItem[]>(
    [...MENU_ITEMS].sort((a, b) => a.order - b.order)
  );

  /**
   * Returns a readonly signal of menu items sorted by order.
   */
  getMenuItems(): Signal<MenuItem[]> {
    return this.menuItems.asReadonly();
  }

  /**
   * Returns a specific menu item by id.
   */
  getMenuItem(id: string): MenuItem | undefined {
    return this.menuItems().find((item) => item.id === id);
  }
}
