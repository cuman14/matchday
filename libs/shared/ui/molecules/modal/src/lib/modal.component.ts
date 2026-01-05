import {
  Component,
  effect,
  ElementRef,
  input,
  model,
  output,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { IconComponent } from '../../../../atoms/icon/src/index';

/**
 * Modal component using native dialog element.
 */
@Component({
  selector: 'ui-modal',
  standalone: true,
  imports: [IconComponent],
  template: `
    <dialog
      #dialogRef
      class="m-auto inset-0 p-0 border-none rounded-2xl bg-transparent max-w-sm w-[calc(100%-2rem)] max-h-[80vh] shadow-2xl overflow-visible backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      (close)="onDialogClose()"
      (click)="onBackdropClick($event)"
    >
      <div
        class="flex flex-col max-h-[80vh] bg-surface-light rounded-2xl overflow-hidden"
        (click)="$event.stopPropagation()"
      >
        <header
          class="flex items-center justify-between p-4 border-b border-border-light bg-surface-secondary"
        >
          <h3 class="m-0 text-lg font-bold text-text-primary">
            {{ title() }}
          </h3>
          <button
            type="button"
            class="flex items-center justify-center p-1 border-none bg-transparent text-text-tertiary cursor-pointer transition-colors duration-200 rounded hover:text-text-primary"
            (click)="close()"
            aria-label="Cerrar"
          >
            <ui-icon name="x" class="w-5 h-5" />
          </button>
        </header>
        <div class="flex-1 overflow-y-auto p-4">
          <ng-content select="[modalBody]" />
        </div>
        @if (hasFooter()) {
        <footer class="p-4 border-t border-border-light">
          <ng-content select="[modalFooter]" />
        </footer>
        }
      </div>
    </dialog>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class ModalComponent {
  title = input.required<string>();
  isOpen = model<boolean>(false);
  hasFooter = input<boolean>(true);
  closed = output<void>();

  private dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogRef');

  constructor() {
    effect(() => {
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) return;

      if (this.isOpen()) {
        dialog.showModal();
      } else {
        dialog.close();
      }
    });
  }

  close(): void {
    this.isOpen.set(false);
    this.closed.emit();
  }

  onDialogClose(): void {
    this.isOpen.set(false);
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (event.target === dialog) {
      this.close();
    }
  }
}
