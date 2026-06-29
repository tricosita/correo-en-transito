import { useEffect, useCallback, useState } from 'react'
import PostalCard from './PostalCard'
import { wasHintShown, markHintShown } from './usePostalStorage'

// Flechas de navegación (SVG inline)
const ChevronLeft = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
)
const ChevronRight = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export default function PostalModal({ postales, initialIndex, storage, onClose }) {
  const [index, setIndex] = useState(initialIndex)
  const [showHint, setShowHint] = useState(() => !wasHintShown())

  const postal = postales[index]

  // Ocultar hint después de un tiempo y marcar como visto
  useEffect(() => {
    if (!showHint) return
    markHintShown()
    const t = setTimeout(() => setShowHint(false), 4000)
    return () => clearTimeout(t)
  }, [showHint])

  // Teclado: flechas para navegar, Escape para cerrar
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowRight') setIndex(i => Math.min(i + 1, postales.length - 1))
    if (e.key === 'ArrowLeft')  setIndex(i => Math.max(i - 1, 0))
  }, [onClose, postales.length])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  const prev = () => setIndex(i => Math.max(i - 1, 0))
  const next = () => setIndex(i => Math.min(i + 1, postales.length - 1))

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      {/* Contenedor de la postal — detiene propagación para no cerrar al clickear la postal */}
      <div
        className="modal-card-wrap"
        onClick={e => e.stopPropagation()}
      >
        {/* Flecha anterior */}
        {index > 0 && (
          <button className="nav-arrow nav-arrow-prev" onClick={prev} aria-label="Postal anterior">
            <ChevronLeft />
          </button>
        )}

        {/* La postal con flip — key fuerza remount al cambiar de postal */}
        <PostalCard
          key={postal.id}
          postal={postal}
          savedData={storage.get(postal.id)}
          onSave={storage.save}
        />

        {/* Flecha siguiente */}
        {index < postales.length - 1 && (
          <button className="nav-arrow nav-arrow-next" onClick={next} aria-label="Postal siguiente">
            <ChevronRight />
          </button>
        )}

        {/* Indicador numérico */}
        <div className="absolute bottom-[-2rem] left-1/2 -translate-x-1/2 text-xs"
          style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.1em' }}>
          {index + 1} / {postales.length}
        </div>
      </div>

      {/* Hint "Hacé click para girar" — solo la primera vez */}
      {showHint && (
        <div className="hint-fade fixed bottom-8 left-1/2 -translate-x-1/2
          text-xs tracking-widest uppercase pointer-events-none"
          style={{ color: 'rgba(245,240,232,0.55)' }}>
          Hacé click para girar
        </div>
      )}

      {/* Botón cerrar */}
      <button
        className="fixed top-4 right-4 z-[110] p-2 rounded-full transition-colors"
        style={{ color: 'rgba(245,240,232,0.55)' }}
        onClick={onClose}
        aria-label="Cerrar"
        onMouseEnter={e => e.currentTarget.style.color = '#F5F0E8'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.55)'}
      >
        <CloseIcon />
      </button>
    </div>
  )
}
