import React from 'react'
import './DownloadButton.css'

type DownloadButtonProps = {
  href?: string
  filename?: string
  children?: React.ReactNode
  className?: string
}

// Classification: Atom — a single-purpose UI primitive (download trigger)
// Rationale: It's a basic interactive control that does one thing; fits `atoms/`.

const DownloadButton: React.FC<DownloadButtonProps> = ({
  href,
  filename,
  children = 'Download',
  className = '',
}) => {
  const base = 'download-button'

  if (href) {
    return (
      <a className={`${base} ${className}`} href={href} download={filename}>
        <span className={`${base}__label`}>{children}</span>
      </a>
    )
  }

  return (
    <button className={`${base} ${className}`} type="button">
      <span className={`${base}__label`}>{children}</span>
    </button>
  )
}

export default DownloadButton
