---
title: "Glosario"
description: "Las palabras y siglas que ves en la pantalla y en esta web, explicadas con sencillez."
sidebar:
  order: 8
---

## El equipo

**Plataforma de fuerza (force plate).** Plataforma plana que se pone en el suelo y mide las fuerzas y los momentos que ejerce una persona sobre él. Movetrics fabrica dos: la F1-3D (grande) y la F1-3D S (compacta).

**FDT (Force Data Terminal).** El dispositivo al que se conectan las plataformas. Las alimenta, las lee todas con un mismo reloj y envía los datos a tu ordenador, móvil o tablet.

**Controller.** Así llama Movetrics Studio al FDT en mensajes como «Controller not connected» (FDT no conectado).

**Sync In, Sync Out.** Tomas jack del FDT que comparten una señal de disparo (trigger) con otros equipos, para poder alinear las grabaciones en el tiempo.

## Las señales

**Fuerza (force).** Se mide en newtons (N). Un kilogramo en reposo presiona con unos 9,81 N.

**Fz.** La fuerza vertical. Cuando una persona está de pie y quieta, la Fz de todas las plataformas juntas es igual a su peso corporal en newtons.

**Fx, Fy.** Las dos fuerzas horizontales, en la dirección de los dos lados de la plataforma. Muestran la frenada y la propulsión al caminar y saltar, y los desplazamientos laterales.

**Mx, My, Mz.** Momentos (moments): el efecto de giro alrededor de los tres ejes, en newtons metro (N·m). De Mx y My se obtiene el centro de presiones. Mz muestra la torsión alrededor del eje vertical. La F1-3D mide las seis señales: Fx, Fy, Fz, Mx, My y Mz. La F1-3D S mide cinco; Mz, solo en la versión bajo pedido.

**Centro de presiones (centre of pressure, CoP).** El punto de la plataforma en el que actúa la fuerza vertical total. Las pruebas de equilibrio indican cómo se mueve mientras la persona está de pie.

**Curva de fuerza (force curve, trace).** La línea que muestra cómo cambia una fuerza con el tiempo.

**Frecuencia de muestreo (sampling rate, samples per second).** Cuántas veces por segundo se mide cada plataforma: 2.000 con una o dos plataformas en un FDT, 1.000 con tres o más.

## La medición

**Puesta a cero o tara (zero, tare).** Llevar a cero la lectura de las plataformas sin nada encima, para que solo cuenten las fuerzas de la persona. [Poner a cero las plataformas](/es/hardware/zero-the-plates/).

**Calibración (calibration).** Establecer a cuántos newtons corresponde la señal de cada sensor. Movetrics lo hace con pesos de referencia; tú también puedes hacerlo con tu peso corporal en la app. [Puesta a cero y calibración: la diferencia](/es/hardware/tare-and-calibration/).

**Intento (trial).** Cada ejecución de una tarea; por ejemplo, un salto.

**Grabación (recording), examen (examination).** Una medición guardada. En la app Movetrics y en Movetrics Cloud se llama «recording». Movetrics Studio la llama «examination» y la guarda dentro de un proyecto y un Subject.

**Subject.** Así llama Studio a la persona a la que mides.

**Configuración de plataformas (plate configuration).** La descripción, dentro del software, de cuántas plataformas hay, dónde está cada una y hacia dónde está orientada.

## Los resultados

**Peso corporal (body weight, BW).** Las fuerzas se expresan a menudo como múltiplos del peso corporal. Así se puede comparar a personas de distinto tamaño, y a una misma persona a lo largo del tiempo.

**Salto con contramovimiento (countermovement jump, CMJ).** Salto que parte de la posición de pie y empieza con una flexión rápida.

**Squat jump (SJ).** Salto desde una sentadilla mantenida, sin flexionar antes.

**Drop jump (DJ).** La persona se deja caer desde un cajón, aterriza y vuelve a saltar de inmediato.

**Altura de salto (jump height).** Se calcula a partir de la velocidad de despegue, que a su vez se obtiene de la curva de fuerza.

**Tasa de desarrollo de la fuerza (rate of force development, RFD).** La rapidez con la que sube la fuerza, en newtons por segundo.

**Simetría (symmetry), izquierda y derecha.** Cómo se reparte la carga entre las dos piernas, medida con una plataforma bajo cada pie. Cuál cuenta como izquierda depende de cómo hayas configurado el software.

## Archivos y servicios

**CSV.** Una tabla en texto plano con tus datos brutos. Se abre con Excel, Numbers, Python, MATLAB y R.

**C3D.** El formato de archivo estándar del software de análisis del movimiento.

**Movetrics Cloud.** Tus grabaciones y resultados en el navegador, compartidos con tu equipo. [Movetrics Cloud](/es/apps/cloud/).

**MCP.** Un estándar abierto con el que asistentes de IA como Claude o ChatGPT pueden leer, con tu permiso, tus datos de Movetrics Cloud.

**TRU Check.** Nuestro servicio de cada dos años: prueba, recalibración e inspección. Superar un TRU Check renueva la garantía de las plataformas. [El TRU Check](/es/service/tru-check/).
