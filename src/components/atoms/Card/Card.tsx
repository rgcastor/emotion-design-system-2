import React from 'react'
import Button from '../Button/Button'
import './Card.css'

type CardVariant = 'vertical' | 'horizontal' | 'minimal'

type CardProps = {
  variant?: CardVariant
  image?: string
  imageAlt?: string
  title?: string
  description?: string
  price?: string
  rating?: number
  ctaLabel?: string
  onCta?: () => void
  className?: string
  children?: React.ReactNode
}

const StarMini = ({ filled }: { filled: boolean }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{
      fill: filled ? 'var(--ds-accent)' : 'var(--color-earth-200)',
      stroke: filled ? 'var(--ds-accent-hover)' : 'var(--color-earth-300)',
      strokeWidth: 2,
    }}
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const MiniRating = ({ value, max = 5 }: { value: number; max?: number }) => (
  <div className="card__rating" aria-label={`${value} out of ${max} stars`}>
    {Array.from({ length: max }, (_, i) => (
      <StarMini key={i} filled={i < value} />
    ))}
    <span className="card__rating-value">{value.toFixed(1)}</span>
  </div>
)

const Card: React.FC<CardProps> = ({
  variant = 'vertical',
  image,
  imageAlt = '',
  title,
  description,
  price,
  rating,
  ctaLabel = 'Add to Cart',
  onCta,
  className = '',
  children,
}) => {
  const classes = ['card', `card--${variant}`, className].filter(Boolean).join(' ')

  if (variant === 'minimal') {
    return (
      <article className={classes}>
        <span className="card__deco card__deco--1" aria-hidden="true" />
        <span className="card__deco card__deco--2" aria-hidden="true" />
        <div className="card__body">
          {title && <h3 className="card__title">{title}</h3>}
          {description && <p className="card__description">{description}</p>}
          {children}
          <Button variant="outline" className="card__cta" onClick={onCta}>
            {ctaLabel}
          </Button>
        </div>
      </article>
    )
  }

  if (variant === 'horizontal') {
    return (
      <article className={classes}>
        {image && (
          <div className="card__image-wrap">
            <img className="card__image" src={image} alt={imageAlt} loading="lazy" />
          </div>
        )}
        <div className="card__body">
          {title && <h3 className="card__title">{title}</h3>}
          {description && <p className="card__description">{description}</p>}
          <div className="card__footer">
            {price && <span className="card__price">{price}</span>}
            {rating !== undefined && <MiniRating value={rating} />}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={classes}>
      {image && (
        <div className="card__image-wrap">
          <img className="card__image" src={image} alt={imageAlt} loading="lazy" />
        </div>
      )}
      <div className="card__body">
        {title && <h3 className="card__title">{title}</h3>}
        {rating !== undefined && <MiniRating value={rating} />}
        {price && <span className="card__price">{price}</span>}
        {children}
        <Button variant="primary" className="card__cta" onClick={onCta}>
          {ctaLabel}
        </Button>
      </div>
    </article>
  )
}

export default Card
