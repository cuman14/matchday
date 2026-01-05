import { Component, inject, OnInit, Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OverlayComponent, OverlayService } from '@matchday/shared/ui/overlay';
import { WelcomeComponent } from './welcome';

type WelcomeComponentType = Type<WelcomeComponent>;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, OverlayComponent, WelcomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'matchday-mobile';
  welcomeContent: WelcomeComponentType | null = null;

  private overlayService = inject(OverlayService);

  ngOnInit(): void {
    // Show welcome screen only on first launch
    const welcomeShown = localStorage.getItem('welcomeShown');

    if (!welcomeShown) {
      this.welcomeContent = WelcomeComponent;
      this.overlayService.show({
        closeOnBackdropClick: false,
        showCloseButton: false,
        fullscreen: true,
      });
    }
  }
}
