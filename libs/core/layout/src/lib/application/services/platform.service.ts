import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

/**
 * Service to detect the current platform (web, mobile web, or native/Capacitor).
 *
 * @example
 * ```typescript
 * const platform = inject(PlatformService);
 *
 * if (platform.isNative()) {
 *   // Running in Capacitor (iOS/Android app)
 * } else if (platform.isMobile()) {
 *   // Running in mobile web browser
 * } else {
 *   // Running in desktop web browser
 * }
 * ```
 */
@Injectable({ providedIn: 'root' })
export class PlatformService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  /**
   * Checks if the app is running in a native environment (Capacitor).
   * @returns true if running in Capacitor (iOS/Android app), false otherwise
   */
  isNative(): boolean {
    if (!this.isBrowser) return false;
    // Detect if running in Capacitor
    return !!(window as Window & { Capacitor?: unknown }).Capacitor;
  }

  /**
   * Checks if the app is running on a mobile device (native or mobile web).
   * @returns true if running on mobile (native app or mobile browser), false otherwise
   */
  isMobile(): boolean {
    if (!this.isBrowser) return false;
    return this.isNative() || this.isMobileWeb();
  }

  /**
   * Checks if the app is running in a web browser (not native).
   * @returns true if running in a web browser, false otherwise
   */
  isWeb(): boolean {
    return this.isBrowser && !this.isNative();
  }

  /**
   * Checks if the app is running in a desktop web browser.
   * @returns true if running in desktop browser, false otherwise
   */
  isDesktop(): boolean {
    return this.isWeb() && !this.isMobileWeb();
  }

  /**
   * Detects if the user agent indicates a mobile browser.
   * @private
   * @returns true if user agent matches mobile patterns, false otherwise
   */
  private isMobileWeb(): boolean {
    if (!this.isBrowser) return false;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  }
}
