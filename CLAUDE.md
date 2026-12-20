# CLAUDE.md

> **Web retirada el 20 de diciembre de 2026, por decisión de Yer.** Este repositorio ya no sirve la
> herramienta: solo una página de aviso y un service worker que borra la copia sin conexión de quien
> la tuviera instalada. **No vuelvas a publicar aquí la herramienta.** La versión vigente es el
> artefacto privado «Anticoagulación en AP» y no debe salir a una web abierta.

## Panel «Mis apps» (control de versiones de Yer)

Esta app (Anticoagulación) está en el panel «Mis apps» de Yer: artefacto `3cbb166a-8d53-4ca1-a65f-2886a31f8b9c` (https://claude.ai/artifact/8VxeJxfbkoZyqXNfKGPCo5).
Su id en el panel es `anticoagulacion`. Lo mantiene Claude con las herramientas de base de datos
del artefacto (`db_query`, `db_get`, `db_write` del servidor claude-artifacts).

**Antes de empezar** a trabajar en la app, lee sus pendientes: `db_query` en la colección
`pendientes` con `app == "anticoagulacion"`. Los que tienen estado `proxima` o `en_curso` son lo
acordado para la próxima versión (a veces en el chat del panel).

**Cuando una versión quede publicada**, apúntala:

- Documento `versiones/<id>` con: `app` "anticoagulacion", `plataforma` (android, ios o web), `version`,
  `n` (número de compilación), `fecha` (ISO con zona horaria), `canal`, `publicada` true,
  `tecnica` false, y `cambios`: lista de `{t, d, s, tec}` (t = asunto del commit, d = detalle,
  s = URL de la sesión de Claude, tec = true si es solo técnico). El más reciente, primero.
- Web: cada push a `main` publica la PWA en GitHub Pages; usa `plataforma` «web», `version` «Web · <día> <mes>» e id `anticoagulacion-web-<aaaa-mm-dd>`.
- Los pendientes resueltos: `estado` "hecho" y `version_hecho` (p. ej. "Android 0.1.26").
  Lo que surja y no se haga, como pendiente nuevo con `estado` "idea" u "proxima",
  `origen` "claude" y `creado` en ISO.

Si en la sesión no están esas herramientas, dile a Yer al terminar qué versión y qué cambios
hay que apuntar en el panel.
