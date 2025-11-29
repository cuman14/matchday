import { Directive, HostBinding, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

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
export class ButtonDirective {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  fullWidth = input<boolean>(false);

  @HostBinding('class')
  get classes(): string {
    return this.computedClasses();
  }

  private computedClasses = computed(() => {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-semibold',
      'rounded-full',
      'transition-all',
      'duration-300',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    // Size classes
    const sizeClasses = {
      sm: ['py-2', 'px-4', 'text-sm'],
      md: ['py-3', 'px-6', 'text-base'],
      lg: ['py-4', 'px-8', 'text-lg', 'shadow-lg'],
    };

    // Variant classes
    const variantClasses = {
      primary: [
        'bg-primary-vibrant',
        'text-white',
        'hover:bg-primary-alt',
        'focus:ring-primary-vibrant',
        'active:scale-95',
      ],
      secondary: [
        'bg-surface-light',
        'dark:bg-surface-dark',
        'text-text-light-primary',
        'dark:text-text-dark-primary',
        'border-2',
        'border-border-light',
        'dark:border-border-dark',
        'hover:bg-bg-light',
        'dark:hover:bg-bg-dark',
        'focus:ring-border-light',
      ],
      outline: [
        'bg-transparent',
        'text-primary-vibrant',
        'border-2',
        'border-primary-vibrant',
        'hover:bg-primary-vibrant',
        'hover:text-white',
        'focus:ring-primary-vibrant',
      ],
      ghost: [
        'bg-transparent',
        'text-text-light-primary',
        'dark:text-text-dark-primary',
        'hover:bg-bg-light',
        'dark:hover:bg-bg-dark',
        'focus:ring-border-light',
      ],
    };

    // Full width
    const widthClasses = this.fullWidth() ? ['w-full'] : [];

    // Loading state
    const loadingClasses = this.loading() ? ['cursor-wait', 'opacity-75'] : [];

    return [
      ...baseClasses,
      ...sizeClasses[this.size()],
      ...variantClasses[this.variant()],
      ...widthClasses,
      ...loadingClasses,
    ].join(' ');
  });
}
