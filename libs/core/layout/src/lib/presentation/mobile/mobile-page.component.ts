import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  IonContent,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { IconComponent } from '@matchday/shared/ui';
import {
  isPageConfig,
  PageConfig,
} from '../../infrastructure/adapters/page-config.interface';

@Component({
  selector: 'app-mobile-page',
  standalone: true,
  imports: [
    RouterOutlet,
    IconComponent,
    IonContent,
    IonRefresher,
    IonRefresherContent,
  ],
  template: `
    <header
      class="top-0 w-full z-10 flex items-center bg-background-light p-4 pb-2 justify-between backdrop-blur-sm pt-[env(safe-area-inset-top)]"
    >
      <h1
        class="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center"
      ></h1>
      <div class="size-12 shrink-0 top-0"></div>
    </header>
    @if (pageShowHeader()) {
    <header
      class="fixed top-0 w-full z-10 flex items-center p-4 pb-2 justify-between pt-[env(safe-area-inset-top)] transition-all duration-300 border-none"
      [class.bg-background-light]="isScrolled()"
      [class.backdrop-blur-sm]="isScrolled()"
      [class.border-b]="isScrolled()"
      [class.border-gray-200]="isScrolled()"
      [class.dark:border-gray-800]="isScrolled()"
    >
      <ui-icon name="chevron-left" size="28" />
      <h1
        class="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center"
      >
        {{ title() }}
      </h1>
      <div class="size-12 shrink-0 top-0"></div>
    </header>
    }
    <ion-content
      [fullscreen]="fullscreen()"
      [scrollEvents]="true"
      (ionScroll)="onScroll($event)"
    >
      @if (enableRefresh()) {
      <ion-refresher slot="fixed" (ionRefresh)="handleRefresh($event)">
        <ion-refresher-content
          pullingText="Desliza para actualizar..."
          refreshingText="Actualizando..."
        >
        </ion-refresher-content>
      </ion-refresher>
      }

      <div class="px-4 min-h-full">
        <router-outlet (activate)="onRouteActivate($event)" />
      </div>
    </ion-content>
  `,
})
export class MobilePageComponent {
  title = signal<string>('');
  enableRefresh = signal<boolean>(false);
  fullscreen = signal<boolean>(false);
  pageShowHeader = signal<boolean>(false);
  isScrolled = signal<boolean>(false);
  private activeComponent: PageConfig | null = null;

  onRouteActivate(component: unknown): void {
    if (isPageConfig(component)) {
      this.activeComponent = component;
      this.title.set(component.pageTitle);
      this.enableRefresh.set(component.pageEnableRefresh ?? false);
      this.fullscreen.set(component.pageFullscreen ?? false);
      this.pageShowHeader.set(component.pageShowHeader ?? false);
    } else {
      this.activeComponent = null;
      this.title.set('');
      this.enableRefresh.set(false);
      this.fullscreen.set(false);
      this.pageShowHeader.set(false);
    }
  }

  onScroll(event: CustomEvent) {
    this.isScrolled.set(event.detail.scrollTop > 10);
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
