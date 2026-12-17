# Tone Deaf

App para entrenar el oído: intervalos y notas, con ensayos, escenario, giras y compositores.
Es una página web que se instala en la pantalla de inicio del teléfono.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa |
| `snd/` | Sonidos de piano, guitarra, violín, chelo, flauta y voz |
| `manifest.webmanifest`, `icons/` | Nombre e ícono al instalarla |
| `sw.js` | Uso sin conexión y recepción de notificaciones |
| `push/send.mjs` | Envía el recordatorio diario |
| `.github/workflows/recordatorio.yml` | Tarea programada que corre `send.mjs` cada hora |

## Puesta en marcha

### 1. Publicar con GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. En *Build and deployment*, elegir **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y guardar.
3. En uno o dos minutos la app queda en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

### 2. Instalar en el iPhone

1. Abrir esa dirección en **Safari**.
2. Tocar **Compartir → Agregar a inicio**.
3. Abrir Tone Deaf desde el ícono nuevo. Desde ahí funcionan el micrófono y las notificaciones.

### 3. Activar el recordatorio diario

1. En la app: **Ajustes → Recordatorio diario**. Elegir la hora y tocar **Activar y generar código**.
2. Aceptar el permiso de notificaciones y tocar **Copiar código**.
3. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**.
   - Nombre: `TONE_DEAF_PUSH`
   - Valor: el código copiado
4. Para probar: pestaña **Actions → Recordatorio diario → Run workflow**. Debe llegar una notificación en unos segundos.

El código es secreto: contiene la llave que permite enviar notificaciones a ese teléfono. No va en ningún archivo del repositorio.

**Cambiar la hora:** se elige en la app, pero hay que generar el código de nuevo y reemplazar el secreto. La hora viaja dentro del código porque no hay un servidor que la recuerde.

### 4. Traer el progreso desde Claude

1. En la versión dentro de Claude: **Ajustes → Respaldo → Copiar mi progreso**.
2. En la app instalada: **Ajustes → Respaldo**, pegar en el cuadro y tocar **Importar respaldo**.

## Cosas que conviene saber

- La tarea programada de GitHub puede atrasarse varios minutos respecto de la hora exacta.
- GitHub puede pausar las tareas programadas de un repositorio que pasa mucho tiempo sin cambios. Si deja de llegar el aviso, revisar la pestaña Actions y reactivarla.
- En la app instalada el progreso se guarda solo en el teléfono. El respaldo de Ajustes sirve para no perderlo.
- Para actualizar la app basta con reemplazar los archivos del repositorio; el teléfono toma la versión nueva la próxima vez que se abre con conexión.

## Créditos

Sonidos: FluidR3 GM, de Frank Wen, vía midi-js-soundfonts.
