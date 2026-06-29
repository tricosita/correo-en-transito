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
      {/* Cabecera mínima */}
      <header className="px-4 pt-6 pb-2 sm:px-6 sm:pt-8">
        <h1 className="text-xs tracking-[0.2em] uppercase"
          style={{ color: 'rgba(245,240,232,0.35)', fontFamily: 'var(--font-ui)' }}>
          Correo en Tránsito
        </h1>
        <p className="text-[0.65rem] tracking-widest mt-0.5"
          style={{ color: 'rgba(245,240,232,0.2)', fontFamily: 'var(--font-ui)' }}>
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
