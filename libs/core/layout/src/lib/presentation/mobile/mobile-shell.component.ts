import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

/**
 * Mobile shell component.
 *
 * Provides the main layout structure for the mobile application.
 * Directly integrates the tab bar to ensure compatibility with IonTabs.
 */
@Component({
  selector: 'app-mobile-shell',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `,
  styleUrl: './mobile-shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileShellComponent {}
