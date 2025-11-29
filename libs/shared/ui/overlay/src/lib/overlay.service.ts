import { Injectable, signal } from '@angular/core';

export interface OverlayConfig {
  closeOnBackdropClick?: boolean;
  showCloseButton?: boolean;
  fullscreen?: boolean; // Make overlay occupy entire viewport
}

@Injectable({
  providedIn: 'root',
})
export class OverlayService {
  private _isVisible = signal(false);
  private _config = signal<OverlayConfig>({
    closeOnBackdropClick: true,
    showCloseButton: true,
    fullscreen: false,
  });

  readonly isVisible = this._isVisible.asReadonly();
  readonly config = this._config.asReadonly();

  show(config?: OverlayConfig): void {
    if (config) {
      this._config.set({ ...this._config(), ...config });
    }
    this._isVisible.set(true);
  }

  hide(): void {
    this._isVisible.set(false);
  }

  toggle(): void {
    this._isVisible.set(!this._isVisible());
  }
}
