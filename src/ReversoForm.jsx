import { useRef, useState, useEffect, useCallback } from 'react'
import { reversoLayout } from './postales'
import html2canvas from 'html2canvas'

const PaperPlane = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

export default function ReversoForm({ postal, savedData, onSave }) {
  const containerRef = useRef(null)
  const lineRefs = useRef({})          // clave: `${campoId}-${lineIdx}`
  const [lineHeightPx, setLineHeightPx] = useState(0)

  const isDark = postal.fondo === 'dark'
  const layout = reversoLayout[postal.id]
  const savedCampos = savedData?.campos ?? {}

  // Calcula el alto de cada "slot de línea" en px
  // a partir del alto real renderizado del contenedor.
  // Así la font-size siempre escala con la imagen.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      setLineHeightPx(el.offsetHeight * layout.lineSpacingPct / 100)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [layout.lineSpacingPct])

  // Guarda todos los campos al perder el foco de cualquier input
  const handleBlur = useCallback(() => {
    const camposToSave = {}
    postal.campos.forEach(campo => {
      const tops = layout.campos[campo.id] || []
      const values = tops.map((_, i) => lineRefs.current[`${campo.id}-${i}`]?.value ?? '')
      camposToSave[campo.id] = values.join('\n').trimEnd()
    })
    onSave(postal.id, camposToSave)
  }, [postal, layout, onSave])

  // Para el botón compartir: revisa inputs vivos Y datos guardados
  const hasContent = postal.campos.some(campo => {
    const tops = layout.campos[campo.id] || []
    return tops.some((_, i) => {
      const el = lineRefs.current[`${campo.id}-${i}`]
      const savedLine = (savedCampos[campo.id] ?? '').split('\n')[i] ?? ''
      return (el ? el.value : savedLine).trim() !== ''
    })
  })

  const fontSize = lineHeightPx > 0 ? lineHeightPx * 0.65 : 16
  const colorClass = isDark ? 'campo-dark' : 'campo-light'

  const compartir = async () => {
    if (!containerRef.current) return
    try {
      const canvas = await html2canvas(containerRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      })
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92)
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File(
        [blob],
        `correo-en-transito-postal-${postal.id}.jpg`,
        { type: 'image/jpeg' }
      )
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Correo en Tránsito' })
      } else {
        const a = document.createElement('a')
        a.href = dataUrl
        a.download = file.name
        a.click()
      }
    } catch (err) {
      if (err.name !== 'AbortError') console.error('Share error:', err)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      onClick={e => e.stopPropagation()}  // evita flip al interactuar con el reverso
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/postales/${postal.reverso}`}
        alt={`Reverso — ${postal.titulo}`}
        className="w-full h-full object-cover select-none"
        draggable={false}
        crossOrigin="anonymous"
      />

      {/*
        Un <input> por cada línea visual de la imagen.
        top%  → posición Y calibrada sobre la línea impresa.
        height → igual al espaciado entre líneas (calculado en px por ResizeObserver).
        fontSize → 65% del alto de línea → texto llena bien el espacio.
      */}
      {postal.campos.flatMap(campo => {
        const tops = layout.campos[campo.id] || []
        const savedLines = (savedCampos[campo.id] ?? '').split('\n')

        return tops.map((top, lineIdx) => (
          <input
            key={`${campo.id}-${lineIdx}`}
            type="text"
            ref={el => { lineRefs.current[`${campo.id}-${lineIdx}`] = el }}
            className={`campo-reverso ${colorClass}`}
            style={{
              position: 'absolute',
              top,
              left: layout.left,
              width: layout.width,
              height: lineHeightPx > 0 ? `${lineHeightPx}px` : `${layout.lineSpacingPct}%`,
              fontSize: `${fontSize}px`,
              lineHeight: `${lineHeightPx > 0 ? lineHeightPx : 24}px`,
            }}
            placeholder={lineIdx === 0 ? campo.placeholder : ''}
            defaultValue={savedLines[lineIdx] ?? ''}
            onBlur={handleBlur}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
          />
        ))
      })}

      {/* Botón compartir: solo visible en el reverso cuando hay contenido */}
      {hasContent && (
        <button
          className="share-btn"
          onClick={compartir}
          aria-label="Compartir postal"
          title="Compartir"
        >
          <PaperPlane />
        </button>
      )}
    </div>
  )
}
