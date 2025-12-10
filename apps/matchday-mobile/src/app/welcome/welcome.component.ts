import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { OverlayService } from '@matchday/shared/ui/overlay';
import { ButtonDirective } from '@matchday/ui/atoms/button';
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

    // Navigate to home within matchday-mobile
    this.router.navigate(['/home']);
  }

  onLogin(): void {
    // Mark welcome as shown
    localStorage.setItem('welcomeShown', 'true');

    // Hide overlay
    this.overlayService.hide();

    // Navigate to login within matchday-mobile
    this.router.navigate(['/login']);
  }
}
