import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  Type,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { IconComponent } from '@matchday/ui/atoms/icon';
import { UI_DIALOG_REF } from './dialog-tokens';

@Component({
  selector: 'ui-dialog-container',
  standalone: true,
  imports: [IconComponent],
  template: `
    <dialog
      #dialog
      class="ui-modal"
      (close)="onNativeClose()"
      (click)="onBackdropClick($event)"
    >
      <div class="ui-modal-container" (click)="$event.stopPropagation()">
        @if (title) {
        <header class="ui-modal-header">
          <h3 class="ui-modal-title">{{ title }}</h3>
          <button
            type="button"
            class="ui-modal-close"
            (click)="close()"
            aria-label="Cerrar"
          >
            <ui-icon name="x" class="w-5 h-5" />
          </button>
        </header>
        }
        <div class="ui-modal-body">
          <ng-container #content />
        </div>
      </div>
    </dialog>
  `,
  styleUrl: '../../../../molecules/modal/src/lib/modal.css',
  encapsulation: ViewEncapsulation.None,
})
export class DialogContainerComponent implements AfterViewInit {
  @ViewChild('dialog') dialogElement!: ElementRef<HTMLDialogElement>;
  @ViewChild('content', { read: ViewContainerRef })
  contentVcr!: ViewContainerRef;

  title?: string;
  private dialogRef = inject(UI_DIALOG_REF);

  ngAfterViewInit() {
    this.dialogElement.nativeElement.showModal();
  }

  attachComponent<T>(component: Type<T>) {
    return this.contentVcr.createComponent(component);
  }

  close() {
    this.dialogRef.close();
  }

  onNativeClose() {
    this.dialogRef.close();
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === this.dialogElement.nativeElement) {
      this.close();
    }
  }
}
