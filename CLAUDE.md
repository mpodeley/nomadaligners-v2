# CLAUDE.md — nomadaligners-v2

Sitio comercial de NomadAligners (ortodoncia con alineadores invisibles, Dra. Daniela Tkach).
Eleventy; el copy vive en `src/*.njk` y en las páginas SEO por servicio y barrio
(`src/alineadores-invisibles-palermo/index.njk`, etc.). Datos en `src/_data/*.json`.
Español, con versión inglesa en `src/en/`.

## Voz — este repo es marca ajena

La guía de estilo global (skill `estilo`) **no manda acá**. Este sitio no es de Matías: es de la
clínica, su público son pacientes, y el registro correcto es otro.

De la guía global se aplica **solo la Capa 1 (Mecánica)** — números, fechas en minúscula,
comillas, sentence case, léxico de relleno. Nada de eso define personalidad.

La **Capa 2 (Voz)** no se aplica. En concreto:

- **El emoji está permitido** y es parte de la identidad (`👇 Evaluá tu sonrisa`,
  `✨ Probá tu nueva sonrisa`, `⭐⭐⭐⭐⭐` en testimonios). Hay ~98 en el sitio y le funcionan
  a su público. No los saques.
- El registro es **cálido y cercano**, no seco. La regla "cifra antes que adjetivo" no aplica:
  acá se habla de confianza y de resultados personales, no de márgenes de error.
- No hace falta el bloque de límites que llevan los sitios de research.

Lo que **sí** se mantiene, porque es bueno en cualquier registro: microcopy honesto que baja la
fricción en vez de inflarla — `src/index.njk:43`, *"No te pedimos email. Es un test visual de
30 segundos."* Ese es el tono a preservar.

## Convenciones

- Voseo, igual que el resto (`Evaluá`, `Conocé a la Dra.`, `Escribinos`). Nunca tuteo.
- Texto de cara al paciente en español; identificadores y comentarios en inglés.
- Nada de promesas clínicas sin respaldo: es un sitio de salud. Los tratamientos se describen,
  no se garantizan.

## WhatsApp y reseñas

- WhatsApp es el canal principal: va primero en todos los bloques de botones, después Docturno
  (turnos) y el correo queda como dato chico (los mails terminan en spam).
- El mensaje precargado sale de `waText` en el front matter de cada página y pasa por el filtro
  `waLink`. Página nueva = `waText` propio. `hideSmileView: true` donde la simulación de Invisalign
  no aplica (implantes, carillas).
- Puntaje de Google: a mano en `src/_data/site.json` (`googleRating`, `googleRatingCheckedISO`). La
  cantidad va redondeada para abajo (`googleReviewCountOver`, "más de 160") porque el mapa embebido
  muestra el número exacto en vivo al lado y no tienen que contradecirse.
- **No se publican reseñas redactadas ni resumidas por nosotros.** Tampoco `aggregateRating` ni
  `Review` en el JSON-LD: Google no muestra estrellas de un negocio que se reseña a sí mismo. La
  ley 17.132 (art. 30) prohíbe publicar cartas de agradecimiento de pacientes y anunciar plazos,
  tipos o precios de prótesis: ante la duda, preguntar antes de publicar.
- No se cuenta que la Dra. Tkach corre (queda para Instagram). SmileRunners sigue como programa.
- La teleconsulta es para ortodoncia: no se ofrece seguimiento por video de implantes.
- El público principal son los pacientes locales (CABA y Zona Norte). Los viajeros tienen su página
  y un bloque en la home, después de las reseñas.
- Implantes: los coloca la Dra. Tkach. No se publica la cantidad de implantes ni "amplia experiencia".
- `gaMeasurementId` en `site.json` prende GA4; cada toque de WhatsApp cuenta como `generate_lead`.

## Lint

```bash
~/.claude/skills/estilo/scripts/lint-prosa.sh . --perfil ajena
```

El perfil `ajena` saltea el chequeo de emoji y afloja el de em dash. Si alguien lo corre sin
`--perfil ajena` va a reportar ~75 emoji que están bien.
