# InglésFácil 1.1 · Inglés profesional de FP
Aplicación independiente de OpoFácil y DigiFácil, sin cuentas ni dependencias.
Está orientada a Inglés Profesional de Diseño en Fabricación Mecánica.

## Contenido
- 7 unidades BIRT: teoría en español y ejemplos en inglés.
- 199 ejercicios originales de gramática, comunicación, traducción y transformación de frases.
- 260 fichas de vocabulario, incluyendo algunos términos repetidos en contextos técnicos distintos.
- 260 ejercicios de huecos contextualizados, 260 de traducción de términos y 260 de dictado de términos.
- 979 actividades individuales de la versión 1.0 (199 + 3 × 260), conservadas sin cambiar identificadores.
- 77 bloques nuevos en formato BIRT con 358 apartados puntuables, en seis formatos: huecos, transformaciones, textos con huecos, relaciones, selección múltiple y comprensión lectora. En total, 1.056 actividades/bloques o 1.337 respuestas puntuables.
- Práctica BIRT: ayuda en español y corrección por apartado, tras comprobar el bloque. Simulacro BIRT: enunciados en inglés, sin ayuda ni corrección hasta entregar; selección de unidades y formatos, mezcla equilibrada de los formatos disponibles si el número de bloques lo permite.
- Los bloques se puntúan por respuesta individual; una respuesta en blanco no resta. Un bloque comprobado parcialmente incorrecto queda pendiente de repaso. La nota es orientativa, no reproduce una escala oficial.
- Fichas, búsqueda, lectura de términos, simulacros, repaso de errores y progreso local.

No hay un banco oficial de examen. Los siete PDF son de BIRT y se han procesado mediante OCR. Los ejercicios son originales, inspirados también en los formatos de autoevaluación visibles en los PDF: casillas de texto, elección de tiempos, relaciones de formas y significados, transformación pasiva y comparativos. No son una copia de Moodle ni un banco de examen oficial. No se incluye material privado del curso ni los PDF originales. Las alternativas de respuesta son las previstas en el banco; una traducción válida diferente puede requerir revisión manual. Los ejercicios de dictado usan voz sintética del navegador (requiere soporte de voz inglesa y puede depender de la conexión). Los ejemplos técnicos son para practicar el idioma, no para realizar operaciones de taller.

## Fuentes
Material del alumno:
- IT01.1 Crafting your professional profile (84 páginas).
- IT01.2 Mastering the job interview (49 páginas).
- IT02.1 Exchanging written messages (45 páginas).
- IT02.2 Engaging in oral communication (45 páginas).
- IT03.1 Giving and asking for advice and instructions (58 páginas).
- IT03.2 Dealing with complaints (51 páginas).
- IT04.1 Understanding company policies and safety guides (60 páginas).

Referencias públicas orientativas para vocabulario profesional (no son el contenido privado de la asignatura):
- BIRT, Diseño en Fabricación Mecánica: https://www.birt.eus/ciclo-formativo/diseno-en-fabricacion-mecanica/
- BIRT, diseño curricular base (documento histórico, orientativo): https://www.birt.eus/wp-content/uploads/2019/07/Disen%CC%83o-en-fabricacion-mecanica-ES.pdf
- University of Colorado, Introductory Engineering Design, capítulo Engineering Drawing: https://www.colorado.edu/program/ide/sites/default/files/attached-files/introductory_engineering_design_textbook_0_0.pdf
- University of California San Diego, Machining notes: https://tmurphy.physics.ucsd.edu/phys122/lectures/02-machining.pdf
- Pearson BTEC Engineering, Unit 41: Manufacturing Secondary Machining Processes: https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/SPEC-BTEC-NAT-ENG-ExtDip.pdf

## Abrir en Windows
Extrae el ZIP y haz doble clic en index.html. La instalación como PWA y el caché offline requieren alojamiento HTTPS.
Los datos se guardan en localStorage del navegador, no se sincronizan entre el móvil y el ordenador.

## GitHub y Cloudflare Workers
1. Crea repositorio privado InglesFacil.
2. Sube todos los archivos del ZIP extraído a la raíz del repositorio. Deben verse index.html, app.js, data.js, style.css, manifest.webmanifest y wrangler.jsonc directamente en la raíz.
3. En Cloudflare Workers & Pages crea una aplicación Worker nueva conectando el repositorio. Usa nombre inglesfacil, rama main.
4. Si pide Build command, déjalo vacío. Deploy command: npx wrangler deploy. Root directory: raíz del repositorio.
5. La configuración wrangler.jsonc despliega solo los archivos estáticos; .assetsignore excluye configuración, documentación y carpetas internas.
6. Comprueba en Deployments que el despliegue fue correcto. Habilita Production URL si está desactivada. Usa la URL exacta que Cloudflare muestre en Domains.
7. Abre esa dirección en Edge o Chrome; si aparece la opción Instalar aplicación, puedes instalarla en Windows o añadirla a la pantalla de inicio del móvil.
Documentación oficial: https://developers.cloudflare.com/workers/static-assets/binding/

## Actualizar desde la versión 1.0
Sube los archivos del ZIP extraído a la raíz del mismo repositorio y acepta sustituir los existentes. El nuevo archivo birt.js debe estar junto a index.html. Conservamos la clave localStorage y todos los identificadores de la v1.0, así que los datos siguen disponibles en el mismo navegador y la misma dirección web, siempre que no se borre su almacenamiento.

## Actualizaciones
Edita data.js y birt.js para incorporar nuevas actividades. Conserva el orden/identificadores de las actividades existentes para no perder sus registros. Cambia la versión del caché en sw.js al actualizar archivos.
