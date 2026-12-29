export const containerClass = 'mx-auto w-full max-w-[1440px] px-6 lg:px-page-margin';

export const sectionPadding = 'py-16 lg:py-section';

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ciruela-900 focus-visible:ring-offset-2';

export const transitionState = 'transition-colors duration-state-change ease-state-change';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'link' | 'linkEco';
export type ButtonSize = 'sm' | 'lg';

const buttonBase = `inline-flex items-center justify-center gap-2 rounded-md font-sans ${transitionState} ${focusRing}`;

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-ciruela-900 text-blanco hover:bg-ciruela-700 active:bg-ciruela-950',
  secondary:
    'border border-borde-fuerte bg-blanco text-whatsapp-700 hover:bg-rosa-100',
  outline:
    'border border-borde-fuerte bg-blanco text-ciruela-900 hover:bg-rosa-100',
  link: 'text-ciruela-900 hover:text-ciruela-700 active:text-ciruela-950 underline underline-offset-4',
  linkEco: 'text-eco-900 hover:text-eco-950 underline underline-offset-4',
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-5 py-2.5 text-label-md',
  lg: 'min-h-[48px] px-6 py-3 text-label-lg',
};

export function buttonClasses({
  variant = 'primary',
  size = 'sm',
  fullWidth = false,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
} = {}): string {
  if (variant === 'link' || variant === 'linkEco') {
    return `${transitionState} ${focusRing} min-h-[44px] inline-flex items-center font-sans text-label-lg underline underline-offset-4 ${buttonVariants[variant]}`;
  }

  return [buttonBase, buttonVariants[variant], buttonSizes[size], fullWidth ? 'w-full' : '']
    .filter(Boolean)
    .join(' ');
}

export const filterButtonBase = `min-h-[44px] px-5 py-2.5 rounded-full font-sans text-label-md inline-flex items-center justify-center cursor-pointer ${transitionState} ${focusRing}`;
export const filterButtonActive =
  'bg-ciruela-900 text-blanco hover:bg-ciruela-700 active:bg-ciruela-950';
export const filterButtonInactive =
  'bg-blanco border border-borde-fuerte text-ciruela-900 hover:bg-rosa-100';

export const fieldClass =
  'min-h-[48px] rounded-md border border-borde-fuerte bg-blanco px-4 py-2 font-sans text-body-md text-tinta-900 focus:border-ciruela-900 focus:outline-none focus:ring-2 focus:ring-ciruela-900';
