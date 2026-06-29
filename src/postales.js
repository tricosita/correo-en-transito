// ─── Datos de las 7 postales ────────────────────────────────────
export const postales = [
  {
    id: 1,
    titulo: "Aula de Ciencias Naturales",
    anverso: "1A.png",
    reverso: "1B.png",
    fondo: "light",
    campos: [
      { id: "remitente", placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "memoria",   placeholder: "¿Qué ves en esta foto?", tipo: "textarea", lineas: 2 },
      { id: "conexion",  placeholder: "¿Algo de esto te recuerda algo?", tipo: "textarea", lineas: 2 },
    ],
  },
  {
    id: 2,
    titulo: "Laboratorio",
    anverso: "2A.png",
    reverso: "2B.png",
    fondo: "dark",
    campos: [
      { id: "remitente", placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "objeto",    placeholder: "¿Conocés algún objeto que vino de afuera del país?", tipo: "textarea", lineas: 2 },
      { id: "origen",    placeholder: "¿De dónde?", tipo: "text" },
    ],
  },
  {
    id: 3,
    titulo: "Highland Watch",
    anverso: "3A.png",
    reverso: "3B.png",
    fondo: "light",
    campos: [
      { id: "remitente", placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "llegada",   placeholder: "¿Tu familia llegó a Pilar de algún otro lugar?", tipo: "textarea", lineas: 2 },
      { id: "trajo",     placeholder: "¿Qué trajo?", tipo: "textarea", lineas: 2 },
    ],
  },
  {
    id: 4,
    titulo: "Equipo de Fútbol 1968",
    anverso: "4A.png",
    reverso: "4B.png",
    fondo: "light",
    campos: [
      { id: "remitente",      placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "reconocimiento", placeholder: "¿Reconocés a alguien en esta foto?", tipo: "text" },
      { id: "dicho",          placeholder: "¿Qué otros dichos del Pellegrini recordás?", tipo: "textarea", lineas: 3 },
    ],
  },
  {
    id: 5,
    titulo: "El Glorioso",
    anverso: "5A.png",
    reverso: "5B.png",
    fondo: "light",
    campos: [
      { id: "remitente", placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "nombre",    placeholder: "¿Cómo llamás vos a este lugar?", tipo: "text" },
      { id: "estado",    placeholder: "¿Cómo lo recordás?", tipo: "textarea", lineas: 3 },
    ],
  },
  {
    id: 6,
    titulo: "Pellegrini 1863",
    anverso: "6A.png",
    reverso: "6B.png",
    fondo: "dark",
    campos: [
      { id: "remitente",  placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "sueno",      placeholder: "¿Qué soñó en voz alta alguien que conocés?", tipo: "textarea", lineas: 3 },
      { id: "construido", placeholder: "¿Se construyó?", tipo: "text" },
    ],
  },
  {
    id: 7,
    titulo: "Tiempo en Bolsa",
    anverso: "7A.png",
    reverso: "7B.png",
    fondo: "dark",
    campos: [
      { id: "remitente", placeholder: "Tu nombre (o ninguno)", tipo: "text" },
      { id: "volver",    placeholder: "¿A qué lugar volviste que no era lo mismo sin alguien especial?", tipo: "textarea", lineas: 3 },
      { id: "mensaje",   placeholder: "Escribile algo al Pellegrini", tipo: "textarea", lineas: 2 },
    ],
  },
]

// ─── Layout exacto por línea visual ────────────────────────────
//
// Estrategia: un <input> individual por cada línea de la imagen.
// • lineSpacingPct: espaciado entre líneas (% del alto de la imagen).
//   Se usa para calcular font-size y height de cada input en JS.
// • left / width: bordes del área de escritura (% del ancho).
// • campos: { id: ['top1%', 'top2%', ...] }
//   Cada 'topN%' es la posición Y del input que se sienta SOBRE esa línea.
//   Fórmula: top = yLinea% − (lineSpacingPct × 0.66)%
//
// Ajuste fino: modificar los 'topN%' si algún campo no coincide con
// la línea al probarlo en el navegador.
//
// Referencia visual:
//   1B – fondo claro,  6 líneas cyan,    x 57-96%,  y 14/23/32/41/50/59%
//   2B – fondo oscuro, 5 líneas blancas, x 59-96%,  y 56/65/73/82/91%
//   3B – fondo claro,  4 líneas grises,  x 55-97%,  y 57/68/79/89%
//   4B – mitad blanca, 3 líneas grises,  x 54-97%,  y 65/75/85%
//   5B – fondo claro,  5 líneas cyan,    x 57-97%,  y 56/65/73/82/90%
//   6B – panel oscuro, 5 líneas claras,  x 54-92%,  y 65/71/78/85/91%
//   7B – panel oscuro, 5 líneas claras,  x 54-92%,  y 65/72/79/86/92%

export const reversoLayout = {
  1: {
    lineSpacingPct: 9,
    left: '57%',
    width: '39%',
    campos: {
      // líneas imagen: 14%, 23%, 32%, 41%, 50%  (6ª en 59% no se usa)
      remitente: ['8%'],
      memoria:   ['17%', '26%'],
      conexion:  ['35%', '44%'],
    },
  },
  2: {
    lineSpacingPct: 8.5,
    left: '59%',
    width: '37%',
    campos: {
      // líneas imagen: 56%, 65%, 73%, 82%, 91%
      remitente: ['50%'],
      objeto:    ['59%', '67%'],
      origen:    ['85%'],   // salta la 4ª línea para dar espacio entre campos
    },
  },
  3: {
    lineSpacingPct: 10.5,
    left: '55%',
    width: '42%',
    campos: {
      // líneas imagen: 57%, 68%, 79%, 89%  (solo 4 líneas → trajo queda en 1)
      remitente: ['50%'],
      llegada:   ['61%', '72%'],
      trajo:     ['82%'],
    },
  },
  4: {
    lineSpacingPct: 10,
    left: '54%',
    width: '43%',
    campos: {
      // líneas imagen: 65%, 75%, 85%  (solo 3 líneas → dicho queda en 1)
      remitente:      ['58%'],
      reconocimiento: ['68%'],
      dicho:          ['78%'],
    },
  },
  5: {
    lineSpacingPct: 8.5,
    left: '57%',
    width: '40%',
    campos: {
      // líneas imagen: 56%, 65%, 73%, 82%, 90%
      remitente: ['50%'],
      nombre:    ['59%'],
      estado:    ['67%', '76%', '84%'],
    },
  },
  6: {
    lineSpacingPct: 6.5,
    left: '54%',
    width: '38%',
    campos: {
      // líneas imagen: 65%, 71%, 78%, 85%, 91%
      remitente:  ['61%'],
      sueno:      ['67%', '74%', '81%'],
      construido: ['87%'],
    },
  },
  7: {
    lineSpacingPct: 6.5,
    left: '54%',
    width: '38%',
    campos: {
      // líneas imagen: 65%, 72%, 79%, 86%, 92%
      // volver(3) + mensaje(2) = 5 slots, remitente(1) = 1 → 6 total vs 5 líneas
      // → mensaje queda en 1 línea (la última disponible)
      remitente: ['61%'],
      volver:    ['68%', '75%', '82%'],
      mensaje:   ['88%'],
    },
  },
}
