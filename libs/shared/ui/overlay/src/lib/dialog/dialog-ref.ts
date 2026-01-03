import { signal } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * Reference to a dialog opened via the UiDialogService.
 * Can be used to close the dialog and receive a result.
 */
export class UiDialogRef<R = any> {
  private readonly _result = signal<R | undefined>(undefined);
  private readonly _closed = new Subject<R | undefined>();

  /** Signal that emits when the dialog is closed. */
  readonly closedSignal = this._result.asReadonly();

  /** Observable that emits when the dialog is closed. */
  readonly closed = this._closed.asObservable();

  /** Internal callback to actually remove the dialog from the DOM. */
  _closeInternal?: (result?: R) => void;

  /**
   * Closes the dialog.
   * @param result Optional result to pass back to the opener.
   */
  close(result?: R): void {
    this._result.set(result);
    this._closed.next(result);
    this._closed.complete();

    if (this._closeInternal) {
      this._closeInternal(result);
    }
  }
}
