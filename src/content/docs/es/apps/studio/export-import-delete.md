---
title: "Exportar, importar y eliminar exámenes"
description: "Guarda exámenes en CSV o C3D, averigua qué archivos obtienes exactamente, exporta varios a la vez, importa un CSV de Studio y elimina un examen."
sidebar:
  order: 12
---

Los exámenes se exportan, importan y eliminan en **View**, con los botones de la barra de herramientas que hay junto a la lista **Exams**.

[![La barra de herramientas junto a la lista Exams, numerada del 1 al 5: eliminar, exportar en CSV, exportar en C3D, importar y guardar las notas.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete** (eliminar)
2. **Export** (exportar en CSV)
3. **Export to C3D** (exportar en C3D)
4. **Import Exam** (importar un examen)
5. **Save Notes** (guardar notas)

## Exporta en CSV

1. En **View**, selecciona el examen en **Exams**.
2. Pulsa **Export** (2), el botón que lleva la marca CSV.
3. Se abre **Select Export Folder** (seleccionar la carpeta de exportación), siempre en tu carpeta de usuario de Windows. Ve a la carpeta donde guardas las exportaciones y pulsa **Select Folder**.
4. Studio lo confirma con «Successfully exported 1 exam(s) to:» (1 examen exportado a:) y el nombre de la carpeta.

Por cada examen, la exportación en CSV crea estos archivos:

| Archivo | Contenido |
|---|---|
| `…-channels.csv` | Los valores medidos a lo largo del tiempo: una fila por muestra. |
| `…-details.csv` | Los datos del examen, los mismos que aparecen en **Exam Details**, en **View**. |
| `…-configuration.csv` | Las plataformas de fuerza: cuáles eran, dónde estaban y hacia dónde estaban orientadas. Lo crean las versiones más recientes de Studio; las anteriores solo crean los dos primeros archivos. |

Todos los nombres empiezan por la fecha y la hora del examen, seguidas del nombre del Subject, por ejemplo `2026-12-05_00_42_00_000_-_A-07_Demo-channels.csv`. Si identificas a los Subjects con códigos, los nombres de las personas no aparecerán en los nombres de los archivos.

[![Tres archivos exportados en una carpeta: un archivo C3D y dos archivos CSV, terminados en -channels.csv y -details.csv.](/img/studio/export-files.webp)](/img/studio/export-files.webp)

Los archivos CSV se abren en Excel, Python, MATLAB y R. Unidades y ejes: [Exportar tus datos](/es/results/export-your-data/#unidades-y-ejes)

## Exporta en C3D

1. Selecciona el examen en **Exams**.
2. Pulsa **Export to C3D** (3).
3. Elige la carpeta y pulsa **Select Folder**.

Obtienes un único archivo `.c3d` con el mismo nombre, para programas de análisis del movimiento.

## Exporta varios exámenes a la vez

[![La pestaña View con dos exámenes seleccionados en la lista, los botones CSV y C3D señalados, Exam Details sin contenido y Generate report en gris.](/img/studio/view-multiselect.webp)](/img/studio/view-multiselect.webp)

1. Mantén pulsada la tecla Ctrl y selecciona con el ratón cada examen que quieras (1).
2. Pulsa **Export** o **Export to C3D** (2).
3. Elige la carpeta. Studio confirma cuántos exámenes ha exportado.

Mientras haya varios exámenes seleccionados, **Exam Details** no muestra nada (3) y **Generate report** está en gris (4). Selecciona un solo examen para volver a ver sus datos.

## Importa un examen

1. Pulsa **Import Exam** (4).
2. Se abre **Select CSV Exam File to Import** (seleccionar el archivo CSV que se va a importar). Solo muestra los archivos terminados en `-channels.csv`, que son los que crea la exportación en CSV de Studio.
3. Selecciona el archivo y pulsa **Open** (abrir).

Guarda juntos, en una misma carpeta, todos los archivos de una exportación. Para llevar un examen a Movetrics Cloud, sube todos sus archivos a la vez. [Importar archivos en Cloud](/es/apps/cloud-import-files/#desde-movetrics-studio)

## Elimina un examen

1. Si vas a necesitar el examen más adelante, expórtalo antes.
2. Selecciona el examen en **Exams**.
3. Pulsa **Delete** (1).

Elimina solo los exámenes que sepas con certeza que no necesitas, por ejemplo un intento grabado por error. Sigue las normas de tu organización sobre conservación y eliminación de registros. [Eliminar tus datos](/es/results/delete-your-data/)

## Protege los archivos exportados

Los archivos exportados contienen datos medidos y el nombre o el código del Subject. Guárdalos donde tu organización conserve este tipo de datos y compártelos solo como permitan sus normas. [Compartir informes y archivos con seguridad](/es/results/export-pdf-safely/)

Relacionado: [Exportar tus datos](/es/results/export-your-data/) · [Revisar un examen en View](/es/apps/studio/review-and-annotate/)
