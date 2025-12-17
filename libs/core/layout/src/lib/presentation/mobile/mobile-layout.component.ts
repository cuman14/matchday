import { Component } from '@angular/core';
import { IonTabs } from '@ionic/angular/standalone';
import { MobileMenuComponent } from './mobile-menu.component';
@Component({
  selector: 'app-mobile-layout',
  standalone: true,
  imports: [IonTabs, MobileMenuComponent],
  template: `
    <ion-tabs class="pt-[env(safe-area-inset-top)]">
      <app-mobile-menu slot="bottom"></app-mobile-menu>
    </ion-tabs>
  `,
})
export class MobileLayoutComponent {}
