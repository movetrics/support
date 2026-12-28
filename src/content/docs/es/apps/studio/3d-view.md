---
title: "Leer la vista 3D"
description: "Qué muestra la vista 3D, cómo leer el centro de presiones y cómo ampliar, inclinar y girar la vista."
sidebar:
  order: 11
---

La vista **3D View** está a la derecha de las gráficas, en **Measure** y en **View**. Muestra las plataformas de fuerza desde arriba, dónde se concentra la carga (el centro de presiones, COP en la pantalla) y hacia dónde apunta la fuerza.

[![La vista 3D con nueve números que señalan las etiquetas de orientación, los números de las plataformas, la esquina marcada, el vector de fuerza y el COP, la lectura del COP, Reset view, Zoom, los mandos Pitch, Roll y Yaw, y las casillas de visualización.](/img/studio/view-3d.webp)](/img/studio/view-3d.webp)

1. **Front** (delante), **Back** (detrás), **Left** (izquierda), **Right** (derecha): las direcciones de la sala, tal como se han definido en la configuración de plataformas.
2. **Números de las plataformas**: 1, 2, etc., los mismos que en la configuración.
3. **Esquina roja**: la esquina de referencia de la plataforma. Tiene que coincidir con la marca de la plataforma real.
4. **Vector de fuerza y COP**: la línea amarilla es el vector de fuerza; el signo + morado marca el centro de presiones.
5. **COP**: el centro de presiones en milímetros. Muestra «—» mientras no hay nadie sobre las plataformas, por ejemplo durante el vuelo de un salto.
6. **Reset view** (restablecer la vista): vuelve a la vista recta desde arriba.
7. **Zoom**: arrastra el control deslizante hacia arriba para ampliar la vista.
8. **Pitch X**, **Roll Y**, **Yaw Z**: arrastra uno de estos mandos hacia los lados para inclinar o girar la vista.
9. **Show COP path**, **Show axes**, **Show vectors**: muestran u ocultan la trayectoria del COP, los ejes y la línea de fuerza.

## Sigue la trayectoria del COP

1. En **View**, selecciona el examen y pulsa ▶ para reproducirlo, o arrastra el control deslizante de tiempo.
2. Deja marcado **Show COP path**. La trayectoria se va dibujando durante la reproducción.
3. Arrastra **Zoom** hacia arriba para ver los movimientos pequeños del COP. La imagen muestra, ampliada, la trayectoria de un salto con contramovimiento.

[![La vista 3D ampliada sobre una plataforma, con la trayectoria del COP como una línea fina y el vector de fuerza.](/img/studio/view-3d-zoomed.webp)](/img/studio/view-3d-zoomed.webp)

## Inclina y gira la vista

1. Arrastra **Pitch X** hacia los lados para inclinar las plataformas hacia ti.
2. Arrastra **Yaw Z** hacia los lados para girarlas.
3. Pulsa **Reset view** para volver a la vista desde arriba.

[![La vista 3D inclinada con Pitch X y girada con Yaw Z, con las plataformas vistas de lado.](/img/studio/view-3d-tilted.webp)](/img/studio/view-3d-tilted.webp)

La vista no se mueve si arrastras dentro de ella: usa los mandos.

## Conviene saber

- Estos controles solo cambian lo que ves, nunca los datos guardados.
- Si la pantalla va lenta, desmarca **3D** en **Show**, en la barra de estado. [La vista 3D va lenta o está en blanco](/es/troubleshooting/3d-view-slow-or-blank/)
- El COP es un valor medido; qué significa para una persona lo valora el profesional. [Qué dicen y qué no dicen los resultados de Movetrics](/es/results/what-results-can-and-cannot-tell-you/)

Relacionado: [Revisar un examen en View](/es/apps/studio/review-and-annotate/) · [Colocar y orientar las plataformas](/es/hardware/position-and-orient-the-plates/)
