import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  IonContent,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import {
  isPageConfig,
  PageConfig,
} from '../../infrastructure/adapters/page-config.interface';

@Component({
  selector: 'app-mobile-page',
  standalone: true,
  imports: [RouterOutlet, IonContent, IonRefresher, IonRefresherContent],
  template: `
    <ion-content [fullscreen]="fullscreen()">
      @if (enableRefresh()) {
      <ion-refresher slot="fixed" (ionRefresh)="handleRefresh($event)">
        <ion-refresher-content
          pullingText="Desliza para actualizar..."
          refreshingText="Actualizando..."
        >
        </ion-refresher-content>
      </ion-refresher>
      }

      <router-outlet (activate)="onRouteActivate($event)" />
    </ion-content>
  `,
})
export class MobilePageComponent {
  title = signal<string>('');
  enableRefresh = signal<boolean>(false);
  fullscreen = signal<boolean>(false);
  private activeComponent: PageConfig | null = null;

  onRouteActivate(component: unknown): void {
    if (isPageConfig(component)) {
      this.activeComponent = component;
      this.title.set(component.pageTitle);
      this.enableRefresh.set(component.pageEnableRefresh ?? false);
      this.fullscreen.set(component.pageFullscreen ?? false);
    } else {
      this.activeComponent = null;
      this.title.set('');
      this.enableRefresh.set(false);
      this.fullscreen.set(false);
    }
  }

  handleRefresh(event: CustomEvent): void {
    if (this.activeComponent?.onPageRefresh) {
      this.activeComponent.onPageRefresh();
    }

    setTimeout(() => {
      (event.target as HTMLIonRefresherElement).complete();
    }, 1000);
  }
}
