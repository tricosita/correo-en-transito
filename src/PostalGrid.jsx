// Grid de 7 miniaturas de postales

export default function PostalGrid({ postales, allData, onOpen }) {
  return (
    <div className="grid gap-3 p-4 sm:p-6"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))' }}>
      {postales.map((postal, i) => {
        const completada = allData[postal.id]?.completada ?? false
        return (
          <button
            key={postal.id}
            onClick={() => onOpen(i)}
            className="group relative block w-full overflow-hidden rounded-sm
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            style={{ aspectRatio: '4/3' }}
            aria-label={`Abrir postal: ${postal.titulo}`}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/postales/${postal.anverso}`}
              alt={postal.titulo}
              className="w-full h-full object-cover transition-transform duration-300
                group-hover:scale-[1.02]"
              draggable={false}
            />

            {/* Overlay muy sutil al hover */}
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10
              transition-opacity duration-300" />

            {/* Indicador mínimo de completada — punto pequeño en esquina superior derecha */}
            {completada && (
              <span
                className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
                style={{ background: '#00D4FF', opacity: 0.75 }}
                aria-label="Reverso completado"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
