import { useState, useCallback } from 'react'

const PREFIX = 'correo_muerto:postal_'
const HINT_KEY = 'correo_muerto:hint_shown'

function loadAll() {
  const out = {}
  for (let i = 1; i <= 7; i++) {
    try {
      const raw = localStorage.getItem(`${PREFIX}${i}`)
      if (raw) out[i] = JSON.parse(raw)
    } catch {}
  }
  return out
}

export function usePostalStorage() {
  const [data, setData] = useState(loadAll)

  const save = useCallback((postalId, campos) => {
    const completada = Object.values(campos).some(v => v && v.trim() !== '')
    const entry = {
      postalId,
      timestamp: new Date().toISOString(),
      campos,
      completada,
    }
    try {
      localStorage.setItem(`${PREFIX}${postalId}`, JSON.stringify(entry))
    } catch {}
    setData(prev => ({ ...prev, [postalId]: entry }))
  }, [])

  const get = useCallback(postalId => data[postalId] ?? null, [data])

  return { save, get, allData: data }
}

export function markHintShown() {
  try { localStorage.setItem(HINT_KEY, '1') } catch {}
}

export function wasHintShown() {
  try { return !!localStorage.getItem(HINT_KEY) } catch { return false }
}
