import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OverlayComponent, OverlayService } from '@matchday/shared/ui/overlay';
import { WelcomeComponent } from './welcome';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, OverlayComponent, WelcomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'matchday-mobile';

  private overlayService = inject(OverlayService);

  ngOnInit(): void {
    // Show welcome screen on first launch
    // const welcomeShown = localStorage.getItem('welcomeShown');

    // For development: Always show welcome screen
    this.overlayService.show({
      closeOnBackdropClick: false,
      showCloseButton: false,
      fullscreen: true, // Make welcome screen fullscreen
    });
  }
}
