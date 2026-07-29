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

## Lint

```bash
~/.claude/skills/estilo/scripts/lint-prosa.sh . --perfil ajena
```

El perfil `ajena` saltea el chequeo de emoji y afloja el de em dash. Si alguien lo corre sin
`--perfil ajena` va a reportar ~75 emoji que están bien.
