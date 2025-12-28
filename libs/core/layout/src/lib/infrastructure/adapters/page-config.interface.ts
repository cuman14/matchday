/**
 * Interface for page configuration.
 *
 * Features can implement this interface to provide page-level configuration
 * that will be used by the mobile page wrapper (MobilePageComponent).
 *
 * This interface is platform-agnostic - features don't need to import
 * any Ionic or mobile-specific dependencies.
 *
 * @example
 * ```typescript
 * export class ManagerDashboardComponent implements PageConfig {
 *   pageTitle = 'Mi Equipo';
 *   pageEnableRefresh = true;
 *   pageShowHeader = true;
 *
 *   onPageRefresh(): void {
 *     // Reload data
 *   }
 * }
 * ```
 */
export interface PageConfig {
  /** Page title shown in the mobile header */
  pageTitle: string;

  /** Enable pull-to-refresh functionality (default: false) */
  pageEnableRefresh?: boolean;

  /** Show header bar with title (default: true) */
  pageShowHeader?: boolean;

  /** Fullscreen content - goes behind header (default: false) */
  pageFullscreen?: boolean;

  /** Enable back button (default: false) */
  pageEnableBackButton?: boolean;

  /** Called when user pulls to refresh */
  onPageRefresh?(): void;
}

/**
 * Type guard to check if a component implements PageConfig
 */
export function isPageConfig(component: unknown): component is PageConfig {
  return (
    component !== null &&
    typeof component === 'object' &&
    'pageTitle' in component
  );
}
