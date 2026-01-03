import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
  Injector,
  Type,
} from '@angular/core';
import { DialogContainerComponent } from './dialog-container.component';
import { UiDialogRef } from './dialog-ref';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from './dialog-tokens';

export interface DialogConfig<D = any> {
  data?: D;
  title?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UiDialogService {
  private appRef = inject(ApplicationRef);
  private injector = inject(EnvironmentInjector);

  open<T, D = any, R = any>(
    component: Type<T>,
    config?: DialogConfig<D>
  ): UiDialogRef<R> {
    const dialogRef = new UiDialogRef<R>();

    // Create the reference injector
    const dialogInjector = Injector.create({
      providers: [
        { provide: UI_DIALOG_REF, useValue: dialogRef },
        { provide: UI_DIALOG_DATA, useValue: config?.data },
      ],
      parent: this.injector,
    });

    // Create the container component
    const containerRef = createComponent(DialogContainerComponent, {
      environmentInjector: this.injector,
      elementInjector: dialogInjector,
    });

    // Set container properties
    containerRef.instance.title = config?.title;

    // Attach to app view hierarchy
    this.appRef.attachView(containerRef.hostView);
    document.body.appendChild(containerRef.location.nativeElement);

    // Initial change detection to populate ViewChild references
    containerRef.changeDetectorRef.detectChanges();

    // Inject the actual content component into the container
    containerRef.instance.attachComponent(component);

    // Set up closing logic
    dialogRef._closeInternal = (result?: R) => {
      // Small delay to allow CSS transitions if we had them
      containerRef.location.nativeElement.querySelector('dialog')?.close();

      this.appRef.detachView(containerRef.hostView);
      containerRef.destroy();
    };

    return dialogRef;
  }
}
