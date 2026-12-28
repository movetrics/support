---
title: "Revisar un examen en View"
description: "Abre un examen guardado, reprodúcelo, lee los valores exactos, añade quién ha medido y tus notas, y guárdalo todo."
sidebar:
  order: 9
---

Usa **View** justo después de grabar, antes de generar un informe o exportar datos.

[![La pestaña View con 16 números que señalan la lista de exámenes, la barra de herramientas, los datos del examen, quién ha medido, las notas, Generate report, las pestañas de las plataformas, las gráficas, los controles de los ejes, los valores, la reproducción, los controles de tiempo, la vista 3D, el COP, los controles 3D y las casillas de Show.](/img/studio/view.webp)](/img/studio/view.webp)

1. **Exams** (exámenes): todos los exámenes guardados, del más reciente al más antiguo, con fecha, hora y Subject.
2. **Barra de herramientas**: eliminar, exportar en CSV, exportar en C3D, importar y guardar las notas. [Ver más abajo](#la-barra-de-herramientas-junto-a-la-lista)
3. **Exam Details** (datos del examen): Subject, fecha y hora de inicio, duración, tipo de examen, configuración y proyecto.
4. **Examinator**: quien ha medido.
5. **Notes**: texto libre sobre el montaje y todo lo que haya salido de forma distinta a lo previsto.
6. **Generate report**: genera el informe del examen seleccionado (necesita internet).
7. **Platform 1**, **Platform 2**, **Combined** (las plataformas juntas): qué plataforma de fuerza muestran las gráficas.
8. **Gráficas**: ForceX, ForceY, ForceZ y, más abajo, MomentX, MomentY, MomentZ. Desplázate por la zona de las gráficas para ver los momentos.
9. **Controles del eje de fuerza**: ↑ y ↓ desplazan la escala, + y − la amplían o la reducen, y = la ajusta a los datos.
10. **Tiempo y valores**: el instante que marca el cursor rojo, con sus fuerzas (N) y momentos (Nm).
11. **Play** y **control deslizante de tiempo**: ▶ reproduce y pausa; arrastra el control para ir a cualquier instante.
12. **Controles del eje de tiempo**: ← y → recorren el tiempo, + y − acercan y alejan, = muestra la grabación completa.
13. **3D View**: las plataformas, el vector de fuerza y el centro de presiones. [Leer la vista 3D](/es/apps/studio/3d-view/)
14. **COP**: el centro de presiones (CoP) en la posición del cursor, en milímetros. Muestra «—» cuando no hay nadie sobre las plataformas.
15. **Controles 3D**: **Reset view**, **Zoom**, **Pitch X**, **Roll Y**, **Yaw Z**, **Show COP path**, **Show axes**, **Show vectors**.
16. **Show** (mostrar): marca o desmarca **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** y **3D** para mostrar u ocultar cada gráfica.

## Comprueba un examen

1. Abre **View** y selecciona el examen en **Exams** (1). La barra de estado muestra «Exam loaded — ready for playback» (examen cargado, listo para reproducir).
2. Compara cada línea de **Exam Details** (3) con lo que tenías previsto. **Exam Type** indica la prueba: por ejemplo, **CMJ Analysis** o, para la de equilibrio, **Static Analysis**. [Tipos de examen](/es/apps/studio/measurement-wizard/#el-tipo-de-examen-en-view)
3. Pulsa ▶ (11) para reproducirlo a velocidad real. Púlsalo otra vez para pausar.
4. Arrastra el control deslizante (11) hasta el instante que te interese. Los valores (10) y el COP (14) se actualizan.
5. Elige **Platform 1** o **Platform 2** (7) para comprobar que en cada plataforma estaba el pie que esperabas.
6. Para ver un detalle, pulsa + en el eje de tiempo (12) y muévete con ← y →. Pulsa = para volver a ver la grabación completa.

Una curva de fuerza válida refleja lo que has visto: la persona de pie y quieta, el movimiento y, al final, la persona estable de nuevo.

:::caution[Al seleccionar un examen cambia el Subject activo]
La persona del examen que selecciones pasa a ser el Subject activo, tanto en la cabecera como en **Home**. Antes de la siguiente prueba, abre **Home** y vuelve a seleccionar el Subject correcto.
:::

## Añade quién ha medido y tus notas

[![La pestaña View con el campo Examinator y las notas rellenos, y la pregunta Unsaved Changes con los botones Save, Discard y Cancel.](/img/studio/view-unsaved-notes.webp)](/img/studio/view-unsaved-notes.webp)

1. Pulsa en **Examinator** (1) y escribe quién ha medido, por ejemplo con un código de personal.
2. Pulsa en el cuadro de notas (2) y describe el montaje, las instrucciones que has dado y todo lo que haya salido de forma distinta a lo previsto.
3. Pulsa **Save Notes** (guardar notas), el último botón de la barra de herramientas. Studio lo confirma con «Changes saved successfully.» (cambios guardados).

Si seleccionas otro examen antes de guardar, Studio pregunta «You have unsaved changes on this exam. Do you want to save them?» (hay cambios sin guardar en este examen, ¿quieres guardarlos?) (3). Elige **Save** para guardar el texto, **Discard** para descartarlo o **Cancel** para seguir en el examen.

Las notas nunca modifican la señal grabada.

## La barra de herramientas junto a la lista

[![La barra de herramientas junto a la lista Exams, numerada del 1 al 5: eliminar, exportar en CSV, exportar en C3D, importar y guardar las notas.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete**: elimina el examen seleccionado. [Elimina un examen](/es/apps/studio/export-import-delete/#elimina-un-examen)
2. **Export** (CSV): guarda el examen en archivos CSV.
3. **Export to C3D**: lo guarda en un archivo C3D.
4. **Import Exam**: añade un examen a partir de una exportación CSV de Studio.
5. **Save Notes**: guarda las notas y quién ha medido.

[Exportar, importar y eliminar exámenes](/es/apps/studio/export-import-delete/)

## Para y comprueba si

- En **Exam Details** no es correcto el Subject, el tipo de examen o la configuración.
- No cuadran la curva de fuerza, la plataforma en la que estaba cada pie o el peso de la persona de pie.
- Las notas van a incluir datos personales que nadie necesita.

No generes un informe a partir de un intento del que tengas dudas. Conserva el examen y anota el motivo en sus notas.

Relacionado: [Decidir si un intento es válido](/es/results/decide-whether-a-trial-is-usable/) · [Generar y guardar un informe](/es/results/generate-and-save-a-report/)
