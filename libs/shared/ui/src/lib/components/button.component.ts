import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'matchday-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [class]="buttonClasses"
      (click)="handleClick($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    button {
      @apply px-4 py-2 rounded-lg font-medium transition-all duration-200;
      @apply focus:outline-none focus:ring-2 focus:ring-offset-2;
      @apply disabled:opacity-50 disabled:cursor-not-allowed;
    }
    
    .btn-primary {
      @apply bg-primary-600 text-white hover:bg-primary-700;
      @apply focus:ring-primary-500;
    }
    
    .btn-secondary {
      @apply bg-secondary-600 text-white hover:bg-secondary-700;
      @apply focus:ring-secondary-500;
    }
    
    .btn-danger {
      @apply bg-red-600 text-white hover:bg-red-700;
      @apply focus:ring-red-500;
    }
    
    .btn-outline {
      @apply border-2 border-primary-600 text-primary-600 hover:bg-primary-50;
      @apply focus:ring-primary-500;
    }
  `],
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'danger' | 'outline' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Output() clicked = new EventEmitter<Event>();

  get buttonClasses(): string {
    const variantClass = `btn-${this.variant}`;
    return variantClass;
  }

  handleClick(event: Event): void {
    if (!this.disabled) {
      this.clicked.emit(event);
    }
  }
}
