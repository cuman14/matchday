import { MenuItem } from '../models/menu-item.model';

/**
 * Default menu items for the application.
 *
 * This constant serves as the single source of truth for navigation
 * items across both desktop and mobile platforms.
 *
 * To add a new menu item:
 * 1. Add a new entry to this array
 * 2. Create the corresponding route in app.routes.ts
 * 3. Both desktop and mobile menus will automatically update
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: 'Inicio',
    icon: 'home',
    route: '/home',
    order: 1,
  },
  {
    id: 'manager',
    label: 'Manager',
    icon: 'briefcase',
    route: '/manager',
    order: 2,
  },
  {
    id: 'profile',
    label: 'Perfil',
    icon: 'user',
    route: '/profile',
    order: 3,
  },
];
