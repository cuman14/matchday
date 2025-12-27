import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import {
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonTabBar,
  IonTabButton,
  IonLabel,
} from '@ionic/angular/standalone';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IconComponent } from '@matchday/shared/ui';
import { NavigationService } from '../../application/services/navigation.service';
import { isPageConfig } from '../../infrastructure/adapters/page-config.interface';

/**
 * Mobile shell component.
 *
 * Provides the main layout structure for the mobile application.
 * Delegates layout to Ionic (ion-header, ion-content, ion-tab-bar).
 * Styling via Tailwind CSS.
 * Header with back button is shown based on PageConfig.
 */
@Component({
  selector: 'app-mobile-shell',
  standalone: true,
  host: { class: 'ion-page' },
  imports: [
    IonApp,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonTabBar,
    IonTabButton,
    IonLabel,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
  ],
  templateUrl: './mobile-shell.component.html',
  styles: [
    `
      app-mobile-shell {
        display: block;
        height: 100%;
      }
      /* Critical iOS Safe Area fix - relies on Ionic runtime classes */
      ion-header.header-ios ion-toolbar:first-of-type {
        padding-top: var(--ion-safe-area-top, env(safe-area-inset-top));
      }
      /* Collapsed header state */
      ion-header.header-collapsed ion-toolbar {
        min-height: 0;
        height: auto;
        padding-bottom: 0;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class MobileShellComponent {
  private readonly navigationService = inject(NavigationService);

  protected readonly menuItems = this.navigationService.getMenuItems();
  protected readonly showHeader = signal(false);
  protected readonly pageTitle = signal('');
  protected readonly enableBackButton = signal(true);

  onRouteActivate(component: unknown): void {
    if (isPageConfig(component)) {
      this.showHeader.set(component.pageShowHeader ?? false);
      this.pageTitle.set(component.pageTitle ?? '');
      this.enableBackButton.set(component.pageEnableBackButton ?? true);
    } else {
      this.showHeader.set(false);
      this.pageTitle.set('');
    }
  }
}
