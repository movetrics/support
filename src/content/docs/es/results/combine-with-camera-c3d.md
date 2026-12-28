---
title: "Añadir las plataformas al C3D de un sistema de cámaras"
description: "Combina en Movetrics Cloud una grabación con el C3D de captura de movimiento de la misma toma: un solo archivo con los marcadores y las plataformas, en su sitio y sincronizados."
sidebar:
  order: 7
---

Si tu laboratorio registra marcadores con un sistema de cámaras, Movetrics Cloud puede añadir los datos de las plataformas de fuerza al archivo C3D de ese sistema. Obtienes un único C3D con los marcadores de las cámaras y tus fuerzas, con cada plataforma en el lugar que ocupa en el laboratorio y sincronizada con los marcadores. Así, los programas de análisis del movimiento, como OpenSim y Visual3D, leen la fuerza y el centro de presiones donde está realmente la plataforma.

## Qué hay que grabar

Planifícalo antes de la sesión: el archivo combinado solo puede ser tan bueno como lo que hayas grabado.

1. **Un marcador en cada una de las cuatro esquinas de todas las plataformas.** Cloud localiza las plataformas gracias a ellos.
2. **Unos toques con una varilla, una vez por cada disposición del laboratorio.** Usa una varilla con un marcador en la punta, llama a ese marcador `rod`, `tap`, `wand` o `tip` en el software de las cámaras y toca cada plataforma de 3 a 5 veces cerca de esquinas distintas. Los toques indican cómo está orientada cada plataforma, sincronizan los dos relojes y permiten comprobar que el centro de presiones cae bajo la punta. De esta toma obtienes una configuración de las plataformas (más abajo la verás): guárdala y úsala en las tomas posteriores con la misma disposición.
3. **Una forma de sincronizar los dos relojes.** Lo mejor es un cable de la salida de sincronización del sistema de cámaras a la entrada Sync In del FDT (Force Data Terminal). Si no hay cable, sirven los toques con la varilla. [Sincronización y salidas analógicas](/es/hardware/sync-and-analog-outputs/)
4. **La grabación del FDT de la misma toma, en Cloud:** grábala en directo en Cloud, o grábala en la app Movetrics y súbela.

## Combina los dos archivos

1. En Movetrics Cloud, abre la grabación de la toma.
2. Pulsa **Download** (descargar).
3. Elige **With your camera's C3D** (con el C3D de tus cámaras).
4. En **Camera C3D of the same take** (C3D de las cámaras de la misma toma), selecciona el archivo C3D del sistema de cámaras.
5. Si en la toma no hay toques con la varilla, selecciona también la configuración de las plataformas que guardaste de una toma anterior, en **Plate setup from an earlier take (optional)**.
6. Pulsa **Download**.

Recibes un archivo ZIP que contiene:

- el C3D combinado,
- un informe que indica hasta qué punto han encajado los dos archivos y qué no se ha podido comprobar,
- una configuración de las plataformas para las próximas tomas con la misma disposición.

La ventana sigue abierta y muestra uno de estos dos mensajes: «Combined. Every check passed.» (combinado; todas las comprobaciones son correctas) o «Combined with warnings. The report in the ZIP says what to look at.» (combinado con avisos; el informe del ZIP indica qué debes mirar). Si hay avisos, lee el informe antes de usar el archivo.

Cloud solo lee el archivo de las cámaras para preparar esta descarga. No lo guarda, y tu grabación no cambia.

## Sincroniza a mano

Si en la toma no hay ni cable de sincronización ni toques con la varilla, abre **Line up by hand** (sincronizar a mano) en la misma ventana e indica cuántos milisegundos después del primer fotograma de las cámaras llegó la primera muestra del FDT. Hazlo solo si conoces ese desfase.

## Comprueba el primer archivo

Con cada nueva disposición del laboratorio, abre el primer archivo combinado en tu propio software de análisis. El vector de fuerza debe salir de la plataforma, debajo del pie. Si en tu análisis usas las fuerzas horizontales (Fx, Fy), en la toma con la que guardas la configuración empuja también la varilla en diagonal contra cada plataforma: así el informe comprueba además la dirección de esas fuerzas.

## Si Cloud rechaza la toma

Cloud te dice por qué. Estos son los motivos más habituales:

- **El archivo no es un C3D.** Elige el archivo `.c3d` del sistema de cámaras correspondiente a la misma toma.
- **No se encuentran las plataformas.** Comprueba que cada una tenga cuatro marcadores en las esquinas y que se vean en la toma.
- **No se pueden sincronizar los relojes.** Conecta el cable de sincronización, graba unos toques con la varilla o escribe el desfase en **Line up by hand**.
- **«Too many merges» (demasiadas combinaciones) o «Two merges are being prepared» (ya se están preparando dos combinaciones).** Espera unos minutos y vuelve a intentarlo.

¿Sigue sin funcionar? [Contacta con soporte](/es/contact/) y adjunta el informe del ZIP o el mensaje que ha mostrado Cloud.

Si trabajas con scripts o quieres conocer el método completo, consulta [developers.movetrics.com: las plataformas en el C3D de tus cámaras](https://developers.movetrics.com/start/camera-c3d/).
