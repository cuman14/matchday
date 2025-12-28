import { ButtonSize, ButtonVariant } from './button.directive';

/**
 * Base CSS class applied to all button variants
 */
export const BUTTON_BASE_CLASS = 'btn-base' as const;

/**
 * CSS classes for different button sizes
 */
export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
  square: 'btn-square',
} as const;

/**
 * CSS classes for different button variants
 */
export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
} as const;

/**
 * CSS class for full width button
 */
export const BUTTON_FULL_WIDTH_CLASS = 'btn-full-width' as const;

/**
 * CSS class for loading state
 */
export const BUTTON_LOADING_CLASS = 'btn-loading' as const;
