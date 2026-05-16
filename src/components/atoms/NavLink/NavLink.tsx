import React from 'react'
import './NavLink.css'

type NavLinkProps = {
  href?: string
  active?: boolean
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  children: React.ReactNode
  className?: string
}

const NavLink: React.FC<NavLinkProps> = ({
  href = '#',
  active = false,
  onClick,
  children,
  className = '',
}) => {
  return (
    <a
      className={`nav-link${active ? ' nav-link--active' : ''}${className ? ` ${className}` : ''}`}
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      <span className="nav-link__text">{children}</span>
      <span className="nav-link__underline" aria-hidden="true" />
    </a>
  )
}

export default NavLink
