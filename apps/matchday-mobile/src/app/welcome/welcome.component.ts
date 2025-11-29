import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { ButtonDirective } from '@matchday/shared/ui/button';
import { OverlayService } from '@matchday/shared/ui/overlay';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [ButtonDirective, LogoComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  private router = inject(Router);
  private overlayService = inject(OverlayService);

  onStart(): void {
    // Mark welcome as shown
    localStorage.setItem('welcomeShown', 'true');

    // Hide overlay
    this.overlayService.hide();

    // Check if running in browser (development)
    if (!Capacitor.isNativePlatform()) {
      window.location.href = 'http://localhost:4200';
      return;
    }

    // Navigate to matchday-web content
    // In development, we redirect to the web app port
    const webAppUrl = 'http://10.0.2.2:4200';
    window.location.href = webAppUrl;
  }

  onLogin(): void {
    // Mark welcome as shown
    localStorage.setItem('welcomeShown', 'true');

    // Hide overlay
    this.overlayService.hide();

    // Navigate to matchday-web content
    const webAppUrl = 'http://10.0.2.2:4200';
    window.location.href = webAppUrl;
  }
}
