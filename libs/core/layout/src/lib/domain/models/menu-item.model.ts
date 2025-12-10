/**
 * Represents a navigation menu item.
 *
 * This model is platform-agnostic and can be used by both
 * desktop and mobile menu components.
 */
export interface MenuItem {
  /** Unique identifier for the menu item */
  id: string;

  /** Display label for the menu item */
  label: string;

  /** Icon name (from Tabler Icons) */
  icon: string;

  /** Route path for navigation */
  route: string;

  /** Display order (lower numbers appear first) */
  order: number;
}
