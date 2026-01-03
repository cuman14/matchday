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
import { IconComponent } from '@matchday/ui/atoms/icon';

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
      class="ui-modal"
      (close)="onDialogClose()"
      (click)="onBackdropClick($event)"
    >
      <div class="ui-modal-container" (click)="$event.stopPropagation()">
        <header class="ui-modal-header">
          <h3 class="ui-modal-title">{{ title() }}</h3>
          <button
            type="button"
            class="ui-modal-close"
            (click)="close()"
            aria-label="Cerrar"
          >
            <ui-icon name="x" class="w-5 h-5" />
          </button>
        </header>
        <div class="ui-modal-body">
          <ng-content select="[modalBody]" />
        </div>
        @if (hasFooter()) {
        <footer class="ui-modal-footer">
          <ng-content select="[modalFooter]" />
        </footer>
        }
      </div>
    </dialog>
  `,
  styleUrl: './modal.css',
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
