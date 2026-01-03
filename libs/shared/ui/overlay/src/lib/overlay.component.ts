import { CommonModule } from '@angular/common';
import { Component, effect, input } from '@angular/core';
import { OverlayService } from './overlay.service';

@Component({
  selector: 'app-overlay',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (overlayService.isVisible()) {
    <div
      class="fixed inset-0 bg-black/50 z-9999 flex items-center justify-center p-4 animate-in fade-in duration-300"
      (click)="onBackdropClick()"
    >
      <div
        class="relative bg-surface-light rounded-2xl max-w-[90vw] max-h-[90vh] overflow-auto shadow-2xl animate-in slide-in-from-bottom-8 duration-300"
        [class.w-screen]="overlayService.config().fullscreen"
        [class.h-screen]="overlayService.config().fullscreen"
        [class.max-w-none]="overlayService.config().fullscreen"
        [class.max-h-none]="overlayService.config().fullscreen"
        [class.rounded-none]="overlayService.config().fullscreen"
        (click)="onContentClick($event)"
      >
        @if (overlayService.config().showCloseButton) {
        <button
          type="button"
          class="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/10 border-none cursor-pointer flex items-center justify-center text-text-primary transition-all duration-200 hover:bg-black/20 hover:scale-110 active:scale-95 z-10"
          (click)="onClose()"
          aria-label="Cerrar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        </button>
        }

        <ng-container *ngComponentOutlet="content()"></ng-container>
      </div>
    </div>
    }
  `,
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
