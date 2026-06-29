import { useState } from 'react'
import ReversoForm from './ReversoForm'

export default function PostalCard({ postal, savedData, onSave }) {
  const [flipped, setFlipped] = useState(false)

  const handleFlip = () => setFlipped(f => !f)

  return (
    <div
      className={`flip-card ${flipped ? 'is-flipped' : ''}`}
      onClick={handleFlip}
    >
      <div className="flip-card-inner">
        {/* ANVERSO */}
        <div className="flip-card-front">
          <img
            src={`${import.meta.env.BASE_URL}assets/postales/${postal.anverso}`}
            alt={postal.titulo}
            className="w-full h-full object-cover select-none"
            draggable={false}
          />
        </div>

        {/* REVERSO */}
        <div className="flip-card-back">
          <ReversoForm
            postal={postal}
            savedData={savedData}
            onSave={onSave}
          />
          {/* Zona de click para volver al anverso (faja superior, fuera del área de campos) */}
          <div
            className="absolute inset-x-0 top-0 h-[8%] cursor-pointer"
            onClick={e => { e.stopPropagation(); setFlipped(false) }}
            title="Girar al anverso"
          />
        </div>
      </div>
    </div>
  )
}
