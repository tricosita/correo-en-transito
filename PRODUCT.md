# Product

## Register

brand

## Users

Múltiples puertas de entrada al mismo proyecto: ex-alumnos y familias del Instituto Carlos Pellegrini, vecinos y comunidad de Pilar sin vínculo directo con el instituto, y visitantes del ecosistema transmedia "Tiempo en Bolsa" (redes, instalaciones físicas, documental). El contexto de uso es personal y semi-privado: alguien que encuentra las postales y decide pararse, girarlas, escribir algo. No hay flujo obligado ni recorrido correcto.

## Product Purpose

Correo en Tránsito es un nodo digital del proyecto transmedia "Tiempo en Bolsa" — archivo vivo de memoria territorial sobre el Instituto Carlos Pellegrini de Pilar (1906–1995, destruido por incendio en 2003). Son 7 postales digitales interactivas: el anverso muestra imágenes históricas del instituto; el reverso es un espacio de escritura personal donde el usuario deposita su propia memoria. El éxito es que alguien gire una postal, escriba algo, y sienta que ese acto importa.

## Brand Personality

Lúdico · Táctil · Sorpresivo

La voz del proyecto es contenida pero emotiva. No explica ni guía en exceso. Confía en que el objeto (la postal, el flip) habla solo. Hay peso histórico en las imágenes, pero la experiencia no es solemne — es más cercana al juego que al museo.

## Anti-references

- **Museos digitales genéricos**: sin sidebar de filtros, sin breadcrumbs institucionales, sin secciones "Sobre el proyecto" con foto del equipo. La información contextual está en las postales, no en la interfaz.
- **Apps de e-cards / postales digitales**: sin plantillas coloridas, sin tipografías festivas, sin botón "Enviar a un amigo", sin animaciones de confetti. Nada que sienta a tarjeta de cumpleaños.
- **Proyectos de memoria académicos/fríos**: sin tono de informe histórico, sin subtítulos explicativos por debajo de cada imagen, sin jerarquía de contenido que parezca un trabajo de investigación.

## Design Principles

1. **El objeto manda, la interfaz desaparece**: la postal es el artefacto; todo lo que la rodea (grid, modal, navegación) debería sentirse casi invisible.
2. **Lúdico sin instrucciones**: el flip se descubre, no se enseña. La única guía es el primer uso ("Hacé click para girar"), nunca más.
3. **La escritura como acto físico**: los inputs sobre el reverso son el diseño. El texto del usuario se convierte en parte de la imagen. No hay formulario, hay un objeto que se completa.
4. **Tensión productiva**: las imágenes son archivo (pasado, fijo); los textos son hoy (presente, variable). Esa tensión es el corazón del proyecto y la interfaz no debe resolverla ni suavizarla.
5. **Peso sin solemnidad**: hay historia pesada aquí. Pero la experiencia es más cercana a encontrar un objeto en una caja que a visitar un memorial.

## Accessibility & Inclusion

- WCAG AA como piso (contraste ≥4.5:1 en texto de interfaz).
- Soporte de teclado completo: navegación entre postales con flechas, cierre con Escape.
- `@media (prefers-reduced-motion)`: el flip debe tener un fallback de crossfade o transición de opacidad sin rotación 3D.
- Los campos de escritura deben ser fácilmente tipeables en mobile (font-size adecuado para no triggerar zoom en iOS).
- Considerar usuarios mayores (ex-alumnos de generaciones anteriores): texto legible, interacciones no crípticas.
