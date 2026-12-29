---
title: "Revisar y corregir un salto en Cloud"
description: "Consulta las comprobaciones de un salto con contramovimiento en Movetrics Cloud, mueve a mano el inicio, el despegue o el aterrizaje y actualiza resultados anteriores."
sidebar:
  order: 13.5
---

En cada salto con contramovimiento (CMJ), Movetrics Cloud detecta por sí solo el inicio del movimiento, el despegue y el aterrizaje, y muestra unas comprobaciones que te indican si puedes fiarte de la grabación. Si alguno de esos instantes no es correcto, puedes moverlo, y Cloud vuelve a calcular todos los resultados del salto.

## Lee las comprobaciones

1. Abre la grabación en Movetrics Cloud y elige la pestaña **Graphs** (gráficas).
2. Baja hasta **Checks on this jump** (comprobaciones de este salto). Cada fila muestra un valor, su límite y **Passes** (correcto) o **Look** (revísalo).

| Comprobación | Qué compara |
|---|---|
| Height from the push and from the time in the air (altura según la propulsión y según el tiempo de vuelo) | Dos formas independientes de obtener la misma altura de salto. Si difieren mucho, puede que la persona no estuviera quieta al empezar, que el cero se haya ido desplazando o que haya aterrizado fuera de la plataforma de fuerza o con las rodillas flexionadas. |
| Standing still before the jump (quietud antes del salto) | Hasta qué punto estaba quieta la persona mientras Cloud leía su peso corporal. Todos los resultados dependen de ese peso. |
| Force in the air (fuerza en el aire) | Sin nada encima, una plataforma debería marcar cero. Un offset desplaza todas las fuerzas en la misma cantidad. |
| Body weight after landing (peso corporal tras el aterrizaje) | La misma persona debería pesar lo mismo antes y después del salto. |
| Take-off and landing timing across contact thresholds (despegue y aterrizaje con distintos umbrales de contacto) | El despegue y el aterrizaje detectados con 1, 5, 10 y 20 N deberían coincidir. |
| Samples per second (muestras por segundo) | La frecuencia de muestreo de la grabación. |

Que una comprobación no se cumpla no cambia ningún valor: solo te indica dónde mirar. Las causas más frecuentes son que la persona no estuviera quieta antes del salto o que hubiera algo encima de una plataforma al ponerla a cero. En [Encuentra tu problema](/es/troubleshooting/start-here/) encontrarás más. Si la grabación no sirve, repite el salto; consulta [Decidir si un intento es válido](/es/results/decide-whether-a-trial-is-usable/).

## Mueve el inicio, el despegue o el aterrizaje

Puedes hacerlo en los saltos con contramovimiento que empiezan con la persona de pie y quieta, siempre que tengas permiso para editar la grabación.

1. En la pestaña **Graphs**, en **Phases of the jump** (fases del salto), elige **Move the phases** (mover las fases).
2. Escribe el inicio, el despegue o el aterrizaje en segundos, tal como aparecen debajo de la curva. Para un ajuste fino, sitúate en un campo y usa las teclas de flecha arriba y abajo: cada pulsación mueve el instante 1 ms o, con Mayús, 10 ms.
3. Elige **Save and work it out again** (guardar y volver a calcular). Para salir sin guardar, elige **Cancel**.

Las fases de frenado y de propulsión no se mueven a mano: dependen de la fuerza, y Cloud las vuelve a calcular a partir de los nuevos instantes. Junto a cada instante que hayas movido aparece el que se detectó («found … s»), y los instantes detectados se conservan. Para deshacer el cambio, elige **Back to the detected times** (volver a los instantes detectados).

Cloud rechaza los instantes que no pueden ser correctos y te dice por qué. Por ejemplo, el inicio tiene que ser anterior al despegue y no puede caer dentro del tramo en que la persona está quieta y se mide su peso.

## Actualiza resultados anteriores

Si Movetrics mide ahora una grabación mejor que cuando se analizó por primera vez, en su pestaña **Overview** (resumen) aparece «Movetrics measures this better now.» (Movetrics ahora mide esto mejor).

1. Elige **See what changes** (ver qué cambia) para saber qué modifica la actualización.
2. Elige **Update the result** (actualizar el resultado). El archivo y tus notas se conservan; solo se vuelven a calcular los valores.
3. Quienes sean propietarios o administradores del espacio de trabajo pueden elegir **Update all older recordings** (actualizar todas las grabaciones anteriores) para actualizar las demás.

Antes de comparar los resultados de una persona a lo largo del tiempo, actualiza los anteriores. Una actualización puede cambiar lo que significa un valor. Por ejemplo, la fuerza máxima de un squat jump o un drop jump es ahora la fuerza más alta antes del despegue; la fuerza de aterrizaje es un valor aparte.

Páginas relacionadas: [Importar archivos](/es/apps/cloud-import-files/) · [Qué dicen y qué no dicen los resultados de Movetrics](/es/results/what-results-can-and-cannot-tell-you/) · [Un resultado no parece correcto](/es/troubleshooting/result-looks-implausible/) · [¿Por qué mi altura de salto es menor que antes?](/es/results/jump-height-lower-than-before/)
