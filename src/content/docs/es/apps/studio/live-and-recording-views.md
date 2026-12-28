---
title: "La pantalla Measure"
description: "Todas las partes de la pestaña Measure: gráficas en directo, pestañas de plataforma, controles de los ejes, vista 3D, Exam recorder y Abort."
sidebar:
  order: 8
---

**Measure** (medir) muestra las señales en directo durante la prueba. Lo que muestres, ocultes o amplíes en pantalla no cambia nunca la medición guardada.

[![Pestaña Measure en el paso 2 de un salto con contramovimiento, con 15 elementos numerados.](/img/studio/measure.webp)](/img/studio/measure.webp)

1. **Nombre de la prueba**, por ejemplo CMJ o Free Recording (grabación libre). Parpadea en rojo mientras Studio graba.
2. **Reloj**: avanza durante la grabación. Antes de grabar sigue mostrando la duración de la grabación anterior.
3. **Subject activo**: la persona a cuyo nombre se guardará este examen.
4. **Platform 1**, **Platform 2**, **Combined** (las plataformas juntas): de qué plataforma de fuerza son las gráficas. «(Comb)» en el nombre de una gráfica significa Combined.
5. **Gráficas de fuerza**: ForceX, ForceY y ForceZ, en newtons (N).
6. **Gráficas de momento**: MomentX, MomentY y MomentZ, en newton metro (Nm).
7. **Controles del eje de fuerza**: ↑ y ↓ desplazan la escala, + y − la amplían o la reducen, y = la ajusta a los datos.
8. **Controles del eje de momento**: lo mismo para las gráficas de momento.
9. **Controles del eje de tiempo**: − muestra más tiempo, + muestra menos y = muestra toda la grabación.
10. **3D View** (vista 3D): las plataformas vistas desde arriba, con el centro de presiones (COP) y el vector de fuerza. [Leer la vista 3D](/es/apps/studio/3d-view/)
11. **Exam recorder** (grabadora de exámenes): **Record** (grabar), **Stop** (detener) y **View** (ver).
12. **Barra de instrucciones**: el paso actual, por ejemplo «Step 2/6 — Please step onto the platform for the system to measure your weight.» (paso 2/6: sube a la plataforma para que el sistema mida tu peso).
13. **Abort** (interrumpir): termina la prueba.
14. **Show** (mostrar): marca o desmarca **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** y **3D** para mostrar u ocultar cada gráfica.
15. **Subject Display minimizado**: púlsalo para recuperar la ventana de instrucciones en grande. [La ventana Subject Display](/es/apps/studio/subject-display/)

## Comprueba las señales antes de que la persona se suba

1. Después de la puesta a cero (tara) y sin nada encima de las plataformas, todas las líneas están en 0 y se mantienen planas.
2. Las gráficas muestran en directo los últimos 10 segundos. El pequeño hueco de cada línea es el punto donde se está dibujando el valor más reciente.
3. Cuando la persona se sube, ForceZ aumenta hasta su peso corporal, aproximadamente, y se estabiliza mientras permanece quieta.
4. Si las líneas dan saltos sin que nada toque las plataformas, para y revisa los cables y las plataformas. [Las plataformas marcan fuerza sin nada encima](/es/troubleshooting/empty-plates-show-force/)

## Exam recorder

| Botón | Qué hace |
|---|---|
| **Record** | Inicia la grabación en un **Free Recording**. En las pruebas guiadas está siempre en gris, porque la grabación la inicia Studio. |
| **Stop** | Termina la grabación en curso y guarda el examen. Solo está activo mientras se graba. |
| **View** | Abre **View** con el examen más reciente. Si aún no has grabado, sale de la prueba sin grabar. Solo está activo cuando no se está grabando. |

**Abort** (13) vuelve a **Home** si la grabación aún no ha empezado; si ya está en marcha, guarda el examen. [Los pasos guiados de cada prueba](/es/apps/studio/measurement-wizard/)

## Cuando termina la prueba

El reloj se para en la duración de la grabación y **View** es el único botón activo de **Exam recorder**. Púlsalo para abrir el examen nuevo. Después de un Free Recording, **Record** también sigue activo. [Cuando termina la prueba](/es/apps/studio/measurement-wizard/#cuando-termina-la-prueba)

## Para que la pantalla vaya fluida

- Si la pantalla responde con lentitud, desmarca **3D** en **Show** (14). [La vista 3D va lenta o está en blanco](/es/troubleshooting/3d-view-slow-or-blank/)
- Elige **Platform 1** o **Platform 2** (4) para comprobar que cada plataforma recibe la carga que esperas.
- Observa a la persona, no solo las líneas. Una línea limpia no demuestra que la tarea se haya hecho bien.

Relacionado: [Los pasos guiados de cada prueba](/es/apps/studio/measurement-wizard/) · [Grabación libre](/es/measure/free-recording/)
