import { InjectionToken } from '@angular/core';
import { UiDialogRef } from './dialog-ref';

/** Injection token that can be used to access the data that was passed in to a dialog. */
export const UI_DIALOG_DATA = new InjectionToken<any>('UiDialogData');

/** Injection token that can be used to access the dialog reference. */
export const UI_DIALOG_REF = new InjectionToken<UiDialogRef<any>>(
  'UiDialogRef'
);
