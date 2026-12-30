import type { ReactNode } from 'react';
import type { IconName } from '../../lib/icons';
import Icon from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: IconName;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  ariaPressed?: boolean;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  lg: 'btn-lg',
};

export default function Button({
  variant = 'primary',
  size = 'sm',
  fullWidth = false,
  icon,
  href,
  type = 'button',
  onClick,
  ariaPressed,
  className,
  children,
}: ButtonProps) {
  const classes = [
    'btn',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'btn-full',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && <Icon name={icon} className="size-[1em] shrink-0" />}
      {children}
    </>
  );

  if (href !== undefined) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} aria-pressed={ariaPressed} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
