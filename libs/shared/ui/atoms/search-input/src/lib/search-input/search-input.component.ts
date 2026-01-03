import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ui-search-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <label
      class="flex items-center gap-2 bg-surface-light rounded-lg px-4 py-3 border border-transparent transition-colors focus-within:border-primary"
    >
      <div
        class="flex items-center justify-center text-text-secondary shrink-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </div>
      <input
        type="text"
        class="flex-1 border-none bg-transparent outline-none text-base text-text-primary min-w-0 placeholder:text-text-tertiary disabled:opacity-50 disabled:cursor-not-allowed"
        [(ngModel)]="value"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [attr.aria-label]="ariaLabel()"
      />
    </label>
  `,
})
export class SearchInputComponent {
  placeholder = input<string>('Buscar...');
  value = model<string>('');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('Buscar');
}
