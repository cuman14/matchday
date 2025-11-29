import { CommonModule } from '@angular/common';
import { Component, effect, input } from '@angular/core';
import { OverlayService } from './overlay.service';

@Component({
  selector: 'app-overlay',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overlay.component.html',
  styleUrl: './overlay.component.css',
})
export class OverlayComponent {
  content = input<any>();

  constructor(public overlayService: OverlayService) {
    // Auto-show overlay if content is provided
    effect(() => {
      if (this.content()) {
        this.overlayService.show();
      }
    });
  }

  onBackdropClick(): void {
    if (this.overlayService.config().closeOnBackdropClick) {
      this.overlayService.hide();
    }
  }

  onClose(): void {
    this.overlayService.hide();
  }

  onContentClick(event: Event): void {
    // Prevent backdrop click when clicking content
    event.stopPropagation();
  }
}
