---
title: "No se detecta el FDT"
description: "Studio, la app para Mac, un dispositivo Android o el navegador no encuentran el FDT por USB-C."
sidebar:
  order: 3
---

Esta página te ayuda si Studio, la app para Mac, un dispositivo Android o el navegador no encuentran el FDT (Force Data Terminal) por cable USB-C. Sigue los pasos en orden y prueba después de cada uno.

## Prueba en este orden

1. **¿Está el FDT encendido y activo?** Mira si el interruptor está en la posición de encendido. Tras 5 minutos sin conexión, el FDT entra en reposo: para activarlo, apágalo y enciéndelo sin nada encima de las plataformas. Si no se enciende, consulta [El FDT no se enciende o no carga](/es/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **¿Lo está usando otro dispositivo?** Cierra la app Movetrics en móviles y tablets, cierra Studio y cierra todas las pestañas del navegador con Movetrics Cloud. Solo un dispositivo a la vez puede usar el FDT.
3. **¿Son el puerto y el cable correctos?** El FDT tiene tres puertos USB-C en la parte trasera: usa el marcado como **PC / COM**. Conecta el cable USB-C suministrado directamente al ordenador, sin hub. Muchos cables USB-C solo sirven para cargar. Prueba también otro puerto USB.
4. **Reinicia en el orden correcto.** Cierra el software, apaga el FDT, espera cinco segundos, enciéndelo sin nada encima de las plataformas y abre el software.
5. **Windows (Studio):** la primera vez, Windows instala un controlador USB para el FDT; espera a que termine. Mientras está conectado, el FDT aparece en el Administrador de dispositivos, en **Puertos (COM y LPT)**, como puerto serie USB. Si tiene una señal de advertencia, desconéctalo, espera y vuelve a conectarlo con internet activo para que Windows pueda descargar el controlador.
6. **Navegador (Cloud):** usa Chrome, Edge o Brave en un ordenador. Safari y los navegadores del iPhone y el iPad no pueden usar dispositivos USB. Cuando el navegador te lo pida, elige el FDT y permite el acceso. Si antes pulsaste **Cancel** (cancelar), inicia la conexión de nuevo.
7. **Android:** el móvil o la tablet tiene que ser compatible con USB OTG. Permite que la app Movetrics use el dispositivo USB cuando Android lo pregunte. Muchos móviles no pueden alimentar el FDT durante mucho tiempo, así que cárgalo antes.
8. **Mac:** usa un puerto USB-C del propio Mac y permite el acceso a la app Movetrics cuando macOS lo pregunte.

## Qué muestra Studio sin un FDT

Studio llama **controller** al FDT. Si no hay ninguno conectado, verás lo siguiente:

- Un signo de interrogación en el extremo derecho de la barra de estado, en lugar de las barras de la batería.
- **Preferences** › **Serial** › **Port** está vacío. Con un FDT aparece su puerto, por ejemplo COM3.
- Al pulsar la tarjeta de una prueba en **Home**, aparece «Critical Error» (error crítico) con el texto «Measure features require registration and controller connected» (para medir hacen falta el registro y un controlador conectado). Conecta el FDT. Si ya está conectado y el mensaje sigue ahí, tu licencia de Studio no está activada. [Licencia de software](/es/buying/software-licence-and-updates/)

[![Mensaje «Measure features require registration and controller connected».](/img/studio/message-measure-requires-registration.webp)](/img/studio/message-measure-requires-registration.webp)

- **Calibrate** (calibrar), en el editor de configuración, muestra «Controller not connected. Please connect the controller before calibration.» (controlador no conectado; conéctalo antes de calibrar).

[![Mensaje «Controller not connected. Please connect the controller before calibration.»](/img/studio/message-controller-not-connected.webp)](/img/studio/message-controller-not-connected.webp)

Después de conectar el FDT, reinicia Studio sin nada encima de las plataformas. Si la conexión se corta con Studio abierto, verás «Controller Disconnected» (controlador desconectado). [Studio muestra «Controller Disconnected»](/es/troubleshooting/controller-disconnected/)

## Si sigue sin aparecer

[Contacta con soporte](/es/contact/) e indica el ordenador y su sistema operativo, el software y su versión, qué hace el FDT al encenderlo y si aparece en el Administrador de dispositivos de Windows.
