import { ButtonSize, ButtonVariant } from './button.directive';

/**
 * Base CSS class applied to all button variants
 */
export const BUTTON_BASE_CLASS =
  'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none cursor-pointer gap-1 active:scale-95' as const;

/**
 * CSS classes for different button sizes
 */
export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'py-2 px-4 text-sm rounded-full',
  md: 'py-3 px-6 text-sm md:text-base rounded-full',
  lg: 'py-4 px-8 text-lg shadow-lg rounded-full',
  square:
    'flex-col items-center justify-center p-4 rounded-2xl gap-3 text-center shadow-lg transition-all duration-200',
} as const;

/**
 * CSS classes for different button variants
 */
export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-vibrant text-white hover:bg-primary-alt focus:ring-primary-vibrant',
  secondary:
    'bg-surface-light dark:bg-surface-dark text-text-light-primary dark:text-text-dark-primary border-2 border-border-light dark:border-border-dark hover:bg-bg-light dark:hover:bg-bg-dark focus:ring-border-light',
  outline:
    'bg-transparent text-primary-vibrant border-2 border-primary-vibrant hover:bg-primary-vibrant hover:text-white focus:ring-primary-vibrant',
  ghost:
    'bg-transparent text-text-light-primary dark:text-text-dark-primary hover:bg-bg-light dark:hover:bg-bg-dark focus:ring-border-light',
} as const;

/**
 * CSS class for full width button
 */
export const BUTTON_FULL_WIDTH_CLASS = 'w-full' as const;

/**
 * CSS class for loading state
 */
export const BUTTON_LOADING_CLASS = 'cursor-wait opacity-75' as const;
