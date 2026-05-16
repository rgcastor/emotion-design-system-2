import { useState } from 'react'
import './App.css'
import heroImg from './assets/hero.png'
import {
  Button,
  ThemeToggle,
  StarRating,
  Card,
  NavLink,
  DownloadButton,
} from './components/atoms'

const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
)

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
)

const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const NAV_LINKS = ['Shop', 'Journal', 'About', 'Contact']

function App() {
  const [rating, setRating] = useState(0)
  const [activeNav, setActiveNav] = useState('Shop')

  return (
    <div className="showcase">
      <header className="showcase__header">
        <div className="showcase__header-inner">
          <span className="showcase__logo">Emotion DS</span>
          <nav className="showcase__nav" aria-label="Main navigation">
            {NAV_LINKS.map(label => (
              <NavLink
                key={label}
                href="#"
                active={activeNav === label}
                onClick={e => { e.preventDefault(); setActiveNav(label) }}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="showcase__main">

        {/* ── Hero ── */}
        <section className="showcase__hero">
          <p className="showcase__eyebrow">Component Library</p>
          <h1 className="showcase__title">Emotion Design System</h1>
          <p className="showcase__subtitle">
            An earthy, organic React component library built on CSS design tokens.
          </p>
        </section>

        {/* ── Buttons ── */}
        <section className="showcase__section" aria-labelledby="btn-heading">
          <header className="showcase__section-header">
            <h2 id="btn-heading" className="showcase__section-title">Button</h2>
            <p className="showcase__section-desc">Three variants × three layouts × disabled state. Hover to see the scale + shadow animation.</p>
          </header>

          <div className="showcase__group">
            <p className="showcase__group-label">Primary</p>
            <div className="showcase__row">
              <Button variant="primary">Shop Now</Button>
              <Button variant="primary" layout="both" icon={<CartIcon />}>Add to Cart</Button>
              <Button variant="primary" layout="icon" icon={<CartIcon />} aria-label="Add to cart" />
              <Button variant="primary" layout="both" icon={<CartIcon />} disabled>Sold Out</Button>
            </div>
          </div>

          <div className="showcase__group">
            <p className="showcase__group-label">Secondary</p>
            <div className="showcase__row">
              <Button variant="secondary">Learn More</Button>
              <Button variant="secondary" layout="both" icon={<HeartIcon />}>Save</Button>
              <Button variant="secondary" layout="icon" icon={<HeartIcon />} aria-label="Save to wishlist" />
              <Button variant="secondary" disabled>Unavailable</Button>
            </div>
          </div>

          <div className="showcase__group">
            <p className="showcase__group-label">Outline</p>
            <div className="showcase__row">
              <Button variant="outline">View Details</Button>
              <Button variant="outline" layout="both" icon={<SearchIcon />}>Search</Button>
              <Button variant="outline" layout="icon" icon={<SearchIcon />} aria-label="Search" />
              <Button variant="outline" disabled>Out of Stock</Button>
            </div>
          </div>
        </section>

        {/* ── Star Rating ── */}
        <section className="showcase__section" aria-labelledby="rating-heading">
          <header className="showcase__section-header">
            <h2 id="rating-heading" className="showcase__section-title">Star Rating</h2>
            <p className="showcase__section-desc">Hover to preview, click to set. Stars scale and glow on interaction.</p>
          </header>

          <div className="showcase__group">
            <p className="showcase__group-label">Interactive</p>
            <div className="showcase__rating-demo">
              <StarRating value={rating} onChange={setRating} />
              <span className="showcase__rating-hint">
                {rating === 0 ? 'Hover and click to rate' : `You rated this ${rating} star${rating !== 1 ? 's' : ''}`}
              </span>
            </div>
          </div>

          <div className="showcase__group">
            <p className="showcase__group-label">Read-only</p>
            <div className="showcase__row">
              <div className="showcase__rating-pair">
                <StarRating value={5} readOnly />
                <span className="showcase__rating-hint">5 stars</span>
              </div>
              <div className="showcase__rating-pair">
                <StarRating value={3} readOnly />
                <span className="showcase__rating-hint">3 stars</span>
              </div>
              <div className="showcase__rating-pair">
                <StarRating value={1} readOnly />
                <span className="showcase__rating-hint">1 star</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Cards ── */}
        <section className="showcase__section" aria-labelledby="card-heading">
          <header className="showcase__section-header">
            <h2 id="card-heading" className="showcase__section-title">Card</h2>
            <p className="showcase__section-desc">Vertical, horizontal, and minimal (no image) layouts. Hover to see the lift effect.</p>
          </header>
          <div className="showcase__cards">
            <Card
              variant="vertical"
              image={heroImg}
              imageAlt="Botanical candle on a wooden surface"
              title="Botanical Candle"
              description="Hand-poured soy wax with notes of cedar and sage."
              price="$38.00"
              rating={4}
              ctaLabel="Add to Cart"
            />
            <Card
              variant="horizontal"
              image={heroImg}
              imageAlt="Linen face cloth folded neatly"
              title="Linen Face Cloth"
              description="Organic linen, naturally dyed. Gentle on all skin types."
              price="$22.00"
              rating={5}
            />
            <Card
              variant="minimal"
              title="Earthy Essentials Kit"
              description="A curated selection of our most-loved natural products, gift-wrapped and ready to send."
              ctaLabel="Explore Kit"
            />
          </div>
        </section>

        {/* ── Theme Toggle ── */}
        <section className="showcase__section" aria-labelledby="theme-heading">
          <header className="showcase__section-header">
            <h2 id="theme-heading" className="showcase__section-title">Theme Toggle</h2>
            <p className="showcase__section-desc">Switches the entire site between light and dark mode. Persists across reloads via localStorage.</p>
          </header>
          <div className="showcase__group">
            <div className="showcase__row">
              <ThemeToggle />
            </div>
            <p className="showcase__hint">The toggle above and the one in the header share the same theme state.</p>
          </div>
        </section>

        {/* ── Nav Link ── */}
        <section className="showcase__section" aria-labelledby="nav-heading">
          <header className="showcase__section-header">
            <h2 id="nav-heading" className="showcase__section-title">Nav Link</h2>
            <p className="showcase__section-desc">Underline animates in from 0 → 100% on hover and stays on the active link. Lifts 1px on hover.</p>
          </header>
          <div className="showcase__group">
            <div className="showcase__row">
              {['Shop', 'Journal', 'About', 'Contact'].map((label, i) => (
                <NavLink key={label} href="#" active={i === 0}
                  onClick={e => e.preventDefault()}>
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* ── Download Button ── */}
        <section className="showcase__section" aria-labelledby="dl-heading">
          <header className="showcase__section-header">
            <h2 id="dl-heading" className="showcase__section-title">Download Button</h2>
            <p className="showcase__section-desc">Original atom — renders as an anchor tag and triggers a file download.</p>
          </header>
          <div className="showcase__group">
            <div className="showcase__row">
              <DownloadButton href={heroImg} filename="hero.png">Download Hero Image</DownloadButton>
            </div>
          </div>
        </section>

      </main>

      <footer className="showcase__footer">
        Emotion Design System — React + CSS Tokens
      </footer>
    </div>
  )
}

export default App
