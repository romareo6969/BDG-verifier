import { useEffect, useRef, useState } from 'react'
import './home.css'

const normalizeDomain = (value = '') =>
  value
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?/i, '')
    .replace(/\/+$/, '')
    .toLowerCase()

const playLinks = [
  { id: 1, label: 'bdg70.com' },
  { id: 2, label: 'bdg3333.com' },
  { id: 3, label: 'bdg345.com' },
  { id: 4, label: 'bdg234.com' },
  { id: 5, label: 'bdgcolor3.com' },
]

const verifiedDomains = playLinks
  .map((link) => normalizeDomain(link.label))
  .filter(Boolean)

const getVisitHref = (label) => {
  const trimmed = label.trim()
  if (!trimmed) return '#'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${normalizeDomain(trimmed)}`
}

function App() {
  const [inputValue, setInputValue] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const node = videoRef.current
    if (!node) return

    const tryPlay = () => {
      const attempt = node.play()
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => {
          // Ignore autoplay blocking errors; user interaction will resolve.
        })
      }
    }

    if (node.readyState >= 2) {
      tryPlay()
    } else {
      node.addEventListener('canplay', tryPlay, { once: true })
    }

    return () => {
      node.removeEventListener('canplay', tryPlay)
    }
  }, [])

  const handleVerify = () => {
    const trimmed = inputValue.trim()
    const normalizedInput = normalizeDomain(trimmed)
    const matchIndex = verifiedDomains.indexOf(normalizedInput)

    if (normalizedInput && matchIndex !== -1) {
      const matchedLabel = playLinks[matchIndex]?.label ?? trimmed
      setVerificationResult({ status: 'success', value: matchedLabel })
    } else {
      setVerificationResult({
        status: 'failure',
        value: trimmed || 'No URL provided',
      })
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleVerify()
    }
  }

  const closeModal = () => setVerificationResult(null)

  return (
    <div className="home-page">
      <div className="mobile-frame">
        <header className="header">
          <img
            src="/assets/header.png"
            alt="BDG Game"
            className="header-logo"
            loading="lazy"
          />
        </header>

        <main className="content">
          <section className="verify-section">
            <div className="verify-input-group">
              <input
                type="text"
                placeholder="Verify BDG GAME URL..."
                aria-label="Verify BDG Game URL"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button type="button" className="primary-btn" onClick={handleVerify}>
                Verify
              </button>
            </div>
          </section>

          <section className="hero-card">
            <h2>A WORLD-CLASS ENTERTAINMENT BETTING PLATFORM</h2>
            <p>INR &amp; USDT dual-currency support, choose freely.</p>
          </section>

          <section className="play-now">
            <h3>🏷 Play now</h3>
            <ul className="links-list">
              {playLinks.map((link) => (
                <li key={link.id} className="links-item">
                  <span className="link-rank">{link.id}</span>
                  <span className="link-url">{link.label}</span>
                  <a
                    href={getVisitHref(link.label)}
                    className="visit-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🔐 Visit
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="promo-section">
            <div className="promo-video">
              <video
                ref={videoRef}
                src="/assets/video.mp4"
                controls
                autoPlay
                muted
                playsInline
                loop
                preload="metadata"
              />
            </div>

            <div className="info-card">
              <h3>Why There Have Many Members &amp; An Agent Choose BDG GAME?</h3>
              <p>
                The platform was launched in 2019 and has been running for more than
                6 years. More than millions of people have chosen BDG GAME. At the
                same time, the latest system is adopted to ensure member information
                security and service quality.
              </p>
            </div>

            <div className="info-card info-card--compact">
              <h3>How to Register as an Agent?</h3>
              <p>
                Select &quot;Promotion&quot; then choose &quot;Invitation Link&quot;.
                Copy the &quot;Invitation Link&quot; and share it with friends so they
                can join.
              </p>
            </div>

            <figure className="footer-graphic">
              <img
                src="/assets/footer.png"
                alt="BDG Game promotional footer"
                loading="lazy"
              />
            </figure>
          </section>
        </main>
      </div>

      {verificationResult && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-modal-title"
        >
          <div className="verify-modal">
            <button
              type="button"
              className="modal-close"
              onClick={closeModal}
              aria-label="Close verification result"
            >
              ×
            </button>
            <div
              className={`modal-icon ${verificationResult.status}`}
              aria-hidden="true"
            >
              {verificationResult.status === 'success' ? '✓' : '!'}
            </div>
            <h4 className="modal-title" id="verify-modal-title">
              {verificationResult.status === 'success' ? 'Verify success' : 'Verify fake'}
            </h4>
            <p className="modal-result">
              result:&nbsp;
              <span>{verificationResult.value}</span>
            </p>
            <div className="modal-actions">
              <button type="button" onClick={closeModal}>
                Okay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
