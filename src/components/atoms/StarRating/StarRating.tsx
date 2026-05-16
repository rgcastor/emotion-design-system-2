import React, { useState } from 'react'
import './StarRating.css'

type StarRatingProps = {
  value?: number
  onChange?: (rating: number) => void
  max?: number
  readOnly?: boolean
  className?: string
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    className={`star__svg${filled ? ' star__svg--filled' : ''}`}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const StarRating: React.FC<StarRatingProps> = ({
  value = 0,
  onChange,
  max = 5,
  readOnly = false,
  className = '',
}) => {
  const [hovered, setHovered] = useState(0)
  const displayValue = hovered || value

  return (
    <div
      className={`star-rating${readOnly ? ' star-rating--readonly' : ''}${className ? ` ${className}` : ''}`}
      role="radiogroup"
      aria-label="Rating"
    >
      {Array.from({ length: max }, (_, i) => {
        const starValue = i + 1
        const isFilled = starValue <= displayValue
        return (
          <button
            key={starValue}
            className={`star${isFilled ? ' star--filled' : ' star--empty'}`}
            type="button"
            role="radio"
            aria-checked={starValue === value}
            aria-label={`${starValue} star${starValue !== 1 ? 's' : ''}`}
            disabled={readOnly}
            onClick={() => !readOnly && onChange?.(starValue)}
            onMouseEnter={() => !readOnly && setHovered(starValue)}
            onMouseLeave={() => !readOnly && setHovered(0)}
          >
            <StarIcon filled={isFilled} />
          </button>
        )
      })}
      {value > 0 && (
        <span className="star-rating__value" aria-live="polite">
          {value} / {max}
        </span>
      )}
    </div>
  )
}

export default StarRating
