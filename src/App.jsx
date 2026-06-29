import { useState, useEffect } from 'react'
import PostalGrid from './PostalGrid'
import PostalModal from './PostalModal'
import { postales } from './postales'
import { usePostalStorage } from './usePostalStorage'

// Precarga todas las imágenes al iniciar para evitar delays al flip
function preloadImages() {
  postales.forEach(p => {
    ;[p.anverso, p.reverso].forEach(name => {
      const img = new Image()
      img.src = `${import.meta.env.BASE_URL}assets/postales/${name}`
    })
  })
}

export default function App() {
  const [modalIndex, setModalIndex] = useState(null) // null = cerrado
  const storage = usePostalStorage()

  useEffect(() => { preloadImages() }, [])

  // Bloquea el scroll del body cuando el modal está abierto
  useEffect(() => {
    document.body.style.overflow = modalIndex !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalIndex])

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Cabecera */}
      <header
        className="px-4 pt-6 pb-3 sm:px-6 sm:pt-8 border-b"
        style={{ borderColor: 'rgba(0,212,255,0.08)' }}
      >
        <h1 style={{
          fontFamily: 'var(--font-hand)',
          fontSize: 'clamp(1.25rem, 3.5vw, 1.875rem)',
          color: 'rgba(245,240,232,0.8)',
          lineHeight: 1.1,
          margin: 0,
        }}>
          Correo en Tránsito
        </h1>
        <p style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '0.7rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.4)',
          margin: '0.3rem 0 0',
        }}>
          Tiempo en Bolsa · Instituto Carlos Pellegrini
        </p>
      </header>

      {/* Grid de postales */}
      <PostalGrid
        postales={postales}
        allData={storage.allData}
        onOpen={setModalIndex}
      />

      {/* Modal con postal expandida */}
      {modalIndex !== null && (
        <PostalModal
          postales={postales}
          initialIndex={modalIndex}
          storage={storage}
          onClose={() => setModalIndex(null)}
        />
      )}
    </div>
  )
}
