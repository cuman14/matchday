import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IonLabel, IonTabBar, IonTabButton } from '@ionic/angular/standalone';
import { IconComponent } from '@matchday/shared/ui';
import { NavigationService } from '../../application/services/navigation.service';

/**
 * Mobile navigation menu component (tab bar).
 *
 * Renders the navigation menu items from NavigationService
 * as a bottom tab bar suitable for mobile applications.
 */
@Component({
  selector: 'app-mobile-menu',
  standalone: true,
  imports: [IonTabBar, IonTabButton, IonLabel, IconComponent],
  template: `
    <ion-tab-bar slot="bottom">
      @for (item of menuItems(); track item.id) {
      <ion-tab-button [tab]="item.id" class="text-text-light-secondary">
        <ui-icon [name]="item.icon" [size]="24" class="mb-1"></ui-icon>
        <ion-label class="text-xs font-medium">{{ item.label }}</ion-label>
      </ion-tab-button>
      }
    </ion-tab-bar>
  `,
  styles: `
    :host {
     display: contents;
    }
    ion-tab-bar {
      padding-bottom: env(safe-area-inset-bottom);
      height: calc(50px + env(safe-area-inset-bottom));
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileMenuComponent {
  private readonly navigationService = inject(NavigationService);
  protected readonly menuItems = this.navigationService.getMenuItems();
}
