import React from 'react'
import './Button.css'

type ButtonVariant = 'primary' | 'secondary' | 'outline'
/** 'label' = text only | 'icon' = icon only | 'both' = icon + label */
type ButtonLayout = 'label' | 'icon' | 'both'

type ButtonProps = {
  variant?: ButtonVariant
  layout?: ButtonLayout
  disabled?: boolean
  icon?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  children?: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  'aria-label'?: string
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  layout = 'label',
  disabled = false,
  icon,
  onClick,
  children,
  className = '',
  type = 'button',
  'aria-label': ariaLabel,
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    layout === 'icon' ? 'btn--icon-only' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {icon && (layout === 'icon' || layout === 'both') && (
        <span className="btn__icon" aria-hidden="true">{icon}</span>
      )}
      {layout !== 'icon' && children && (
        <span className="btn__label">{children}</span>
      )}
    </button>
  )
}

export default Button
