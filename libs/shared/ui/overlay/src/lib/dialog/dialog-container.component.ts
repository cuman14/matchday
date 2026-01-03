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
import { IconComponent } from '../../../../atoms/icon/src/index';
import { UI_DIALOG_REF } from './dialog-tokens';

@Component({
  selector: 'ui-dialog-container',
  standalone: true,
  imports: [IconComponent],
  template: `
    <dialog
      #dialog
      class="m-auto inset-0 p-0 border-none rounded-2xl bg-transparent max-w-sm w-[calc(100%-2rem)] max-h-[80vh] shadow-2xl overflow-visible backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      (close)="onNativeClose()"
      (click)="onBackdropClick($event)"
    >
      <div
        class="flex flex-col max-h-[80vh] bg-surface-light rounded-2xl overflow-hidden"
        (click)="$event.stopPropagation()"
      >
        @if (title) {
        <header
          class="flex items-center justify-between p-4 border-b border-border-light bg-surface-secondary"
        >
          <h3 class="m-0 text-lg font-bold text-text-primary">{{ title }}</h3>
          <button
            type="button"
            class="flex items-center justify-center p-1 border-none bg-transparent text-text-tertiary cursor-pointer transition-colors duration-200 rounded hover:text-text-primary"
            (click)="close()"
            aria-label="Cerrar"
          >
            <ui-icon name="x" class="w-5 h-5" />
          </button>
        </header>
        }
        <div class="flex-1 overflow-y-auto p-4">
          <ng-container #content />
        </div>
      </div>
    </dialog>
  `,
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
