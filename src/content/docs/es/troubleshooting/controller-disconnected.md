---
title: "Studio muestra «Controller Disconnected»"
description: "Studio ha perdido la conexión con el FDT. Vuelve a conectar, comprueba que llegan datos y, si no, reinicia Studio."
sidebar:
  order: 3
---

Studio llama **controller** al FDT (Force Data Terminal). El mensaje **Controller Disconnected** (controlador desconectado) significa que Studio ha perdido la conexión USB con el FDT. Los exámenes guardados no se ven afectados.

[![Mensaje Controller Disconnected: «The connection to the controller was lost: The I/O operation has been aborted because of either a thread exit or an application request. Please check the USB connection and press Reconnect, or close.» (se ha perdido la conexión con el controlador; comprueba la conexión USB y pulsa Reconnect, o cierra). Reconnect lleva el número 1 y Close, el 2.](/img/studio/message-controller-disconnected.webp)](/img/studio/message-controller-disconnected.webp)

1. **Reconnect** vuelve a conectar Studio con el FDT.
2. **Close** cierra el mensaje sin conectar.

## Vuelve a conectar

1. Deja todas las plataformas sin nada encima.
2. Comprueba que el FDT está encendido y que el cable USB-C está bien metido, tanto en el FDT como en el ordenador.
3. Pulsa **Reconnect**.
4. En **Home**, revisa el proyecto, la configuración y el Subject, e inicia la prueba.
5. Comprueba que la puesta a cero (tara) termina y que ForceZ sube cuando la persona pisa las plataformas. Si es así, la conexión se ha recuperado.

## Si después de Reconnect no llegan datos

Si el mensaje desaparece, pero las líneas siguen planas o la puesta a cero no termina, reinícialo todo en este orden:

1. Si hay una prueba abierta, pulsa **Abort** (interrumpir).
2. Pulsa **Exit** (salir), arriba a la derecha en Studio.
3. Apaga el FDT, espera cinco segundos y enciéndelo sin nada encima de las plataformas.
4. Abre Studio y espera a que termine de arrancar. Sigue sin poner nada encima de las plataformas.
5. En **Home**, selecciona otra vez el proyecto, la configuración y el Subject (Studio no recuerda el Subject al reiniciarse).
6. Inicia la prueba.

## Cómo evitarlo

- Usa el cable USB-C suministrado y conéctalo directamente al ordenador, sin hub.
- Deja el FDT encendido y conectado durante toda la sesión.

## Contacta con soporte si

El mensaje vuelve a aparecer durante la sesión o Studio sigue sin mostrar datos después de reiniciarlo todo. Anota la hora, qué estaba haciendo Studio y su versión, que verás en **Preferences** › **About**. [Contactar con soporte](/es/contact/)

Relacionado: [No se detecta el FDT](/es/troubleshooting/fdt-not-detected/) · [La puesta a cero (tara) no termina](/es/troubleshooting/tare-does-not-finish/)
