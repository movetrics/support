---
title: "Sincronización y salidas analógicas"
description: "Usa las plataformas junto con captura de movimiento, EMG, cámaras o las entradas analógicas de un laboratorio."
sidebar:
  order: 15
---

El FDT (Force Data Terminal) se puede combinar de tres maneras con otros equipos de laboratorio:

- **Sync In y Sync Out:** todos los equipos comparten una señal de disparo (trigger), y así las grabaciones se pueden alinear en el tiempo.
- **Salidas analógicas:** las fuerzas llegan en forma de tensión al sistema de registro de tu laboratorio.
- **Transmisión digital:** los datos se envían por USB a software de investigación como Lab Streaming Layer, Python o MATLAB.

## Sync In y Sync Out

En la parte frontal del FDT hay tres tomas jack de 3,5 mm, rotuladas Sync Out, Sync In 1 y Sync In 2. Con ellas, las plataformas de fuerza comparten la línea de trigger con tu sistema de captura de movimiento, EMG o cámaras.

- **Sync In** recibe el trigger de tu sistema como señal lógica de 0 a 5 V (TTL).
- **Sync Out** reenvía de inmediato la señal, con un nivel de 3,3 V, de modo que una sola línea de trigger pasa por el FDT y sigue hasta el siguiente equipo.
- Una entrada TTL interpreta 3,3 V como nivel alto. Si la entrada del siguiente equipo está especificada solo para 5 V, intercala un adaptador de nivel en el cable.
- Usa cables apantallados y conecta únicamente señales lógicas de 0 a 5 V. Una tensión más alta puede dañar el FDT, y la garantía no cubre ese daño.

El cableado para Delsys, Noraxon, Qualisys, Vicon y otros sistemas, paso a paso: [movetrics.com: conectar plataformas de fuerza con EMG y captura de movimiento](https://movetrics.com/es/conectar-emg-captura-movimiento/). Cómo alinear las grabaciones en tu propio código: [developers.movetrics.com: grabar con EMG y cámaras](https://developers.movetrics.com/start/emg-and-cameras/).

## Salidas analógicas

En la parte trasera, un conector DB-25 hembra ofrece 16 salidas de ±10 V para las plataformas 1 y 2. Tu sistema las lee con su propio reloj, a la vez que las cámaras o la EMG, como con cualquier plataforma de fuerza analógica. 0 V significa «sin carga» según la última puesta a cero, así que no pongas nada encima de las plataformas mientras arranca el FDT. Para convertir una tensión en un valor, multiplícala por las unidades por voltio de esta tabla.

| Plataforma 1 | Plataforma 2 | Señal | Fondo de escala a ±10 V | Unidades por voltio |
|---|---|---|---|---|
| A1 | A9 | Fz | ±8.000 N | 800 N |
| A2 | A10 | Fx | ±2.000 N | 200 N |
| A3 | A11 | Fy | ±2.000 N | 200 N |
| A4 | A12 | Mz | ±720 N·m | 72 N·m |
| A5 | A13 | Mx | ±720 N·m | 72 N·m |
| A6 | A14 | My | ±720 N·m | 72 N·m |
| A7 | A15 | CoP x | ±15 cm | 1,5 cm |
| A8 | A16 | CoP y | ±30 cm | 3 cm |

Ten esto en cuenta antes de grabarlas:

- Las salidas solo dan valores **mientras el FDT transmite datos**, es decir, mientras la app, Studio o Cloud graban o muestran datos en directo.
- Se actualizan hasta 500 veces por segundo y plataforma.
- Si un valor supera el fondo de escala, la salida se queda en el extremo del rango. En un levantamiento pesado, la Fz analógica no pasa de 8.000 N por plataforma aunque la plataforma mida más; para esos levantamientos, usa los datos digitales.
- **Fy y Mx** (A3, A5, A11, A13) tienen el signo contrario al que muestra Movetrics Studio.
- Las salidas del centro de presiones (CoP) dan 0 V mientras Fz es inferior a 30 N, y varían en pasos de 1 cm. Si necesitas el centro de presiones con resolución milimétrica, calcúlalo en tu software a partir de las fuerzas y los momentos, o usa los datos digitales.
- En la F1-3D S, Mz se calcula, no se mide.
- En reposo, una salida puede desviarse de 0 V unas decenas de milivoltios. Para eliminar ese offset, graba unos segundos sin nada encima de las plataformas mientras el FDT transmite y resta a cada canal su media.
- Conecta las salidas solo a entradas cuya resistencia de entrada sea de 10 kΩ o más.

### Retardo de las salidas analógicas

Los valores analógicos llegan a tu sistema con un pequeño retardo. Es igual en todas las grabaciones hechas con los mismos ajustes, así que basta con medirlo una vez:

1. Conecta un interruptor a otra entrada del mismo sistema de registro. Golpea una plataforma diez veces con una varilla que cierre el interruptor en el instante del contacto.
2. Mide el tiempo que pasa entre la señal del interruptor y el inicio de la fuerza. Ese es tu retardo.
3. Introdúcelo como desfase en tu análisis o desplaza los canales de fuerza ese mismo tiempo. El valor sirve mientras no cambien la frecuencia de muestreo ni los ajustes de los filtros.

Hacemos esta comprobación contigo durante la puesta en marcha. Si necesitas una precisión de milisegundos, pídenos que desactivemos el filtro paso bajo que el FDT aplica a las salidas analógicas y filtra después los datos en tu software con un filtro sin desfase. Las cifras de cada ajuste están en [movetrics.com: retardo de las salidas analógicas](https://movetrics.com/es/conectar-emg-captura-movimiento/).

Para recibir la asignación de pines del conector, escríbenos a [support@movetrics.com](mailto:support@movetrics.com). La descripción técnica completa está en [developers.movetrics.com: salidas analógicas](https://developers.movetrics.com/reference/23-analog-outputs/).

## Transmisión digital a software de investigación

Por USB-C, el FDT envía 2.000 muestras por segundo y plataforma con una o dos plataformas, y 1.000 con tres o más. Cada muestra lleva una marca de tiempo del reloj del FDT, que es el mismo para todas las plataformas. Si necesitas precisión temporal de laboratorio, usa USB, no Bluetooth.

Para Lab Streaming Layer (LabRecorder), Python, MATLAB y similares, consulta [developers.movetrics.com](https://developers.movetrics.com/).
