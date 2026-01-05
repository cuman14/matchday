import {
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  OnInit,
  Renderer2,
} from '@angular/core';
import {
  BUTTON_BASE_CLASS,
  BUTTON_FULL_WIDTH_CLASS,
  BUTTON_LOADING_CLASS,
  BUTTON_SIZE_CLASSES,
  BUTTON_VARIANT_CLASSES,
} from './button.config';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'square';

@Directive({
  selector: 'button[appButton], a[appButton]',
  standalone: true,
  host: {
    '[attr.type]': 'type()',
    '[attr.disabled]': 'disabled() || loading() ? true : null',
    '[attr.aria-busy]': 'loading()',
    '[attr.aria-disabled]': 'disabled()',
  },
})
export class ButtonDirective implements OnInit {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  fullWidth = input<boolean>(false);

  private previousClasses: string[] = [];

  buildClassEffect = effect(() => {
    this._applyClasses();
  });

  ngOnInit() {
    // No need to add base class separately, it's included in _applyClasses
    this._applyClasses();
  }

  private _applyClasses() {
    const sizeClasses = BUTTON_SIZE_CLASSES[this.size()];
    const variantClasses = BUTTON_VARIANT_CLASSES[this.variant()];
    const widthClasses = this.fullWidth() ? BUTTON_FULL_WIDTH_CLASS : '';
    const loadingClasses = this.loading() ? BUTTON_LOADING_CLASS : '';

    const newClasses = [
      BUTTON_BASE_CLASS,
      sizeClasses,
      variantClasses,
      widthClasses,
      loadingClasses,
    ];

    if (this.size() === 'square') {
      newClasses.push('group');
    }

    const allNewClasses = newClasses
      .filter((cls) => cls)
      .flatMap((cls) => cls.split(/\s+/));

    this._removeDynamicClasses();
    this._addDynamicClasses(allNewClasses);
    this.previousClasses = allNewClasses;
  }

  private _removeDynamicClasses() {
    this.previousClasses.forEach((cls) => {
      this.renderer.removeClass(this.elementRef.nativeElement, cls);
    });
  }
  private _addDynamicClasses(newClasses: string[]) {
    newClasses.forEach((cls) => {
      this.renderer.addClass(this.elementRef.nativeElement, cls);
    });
  }
}
