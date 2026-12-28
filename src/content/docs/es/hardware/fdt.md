---
title: "FDT (Force Data Terminal)"
description: "El FDT por delante y por detrás: la luz, el interruptor, el botón y los puertos, y para qué sirve cada uno."
sidebar:
  order: 3
---

El FDT (Force Data Terminal) es el equipo que une las plataformas de fuerza con tu ordenador, móvil o tablet. Conecta y alimenta las plataformas, las lee todas con un mismo reloj y envía los datos. Mide 27 × 21 × 14 cm, pesa 1,75 kg y funciona con su batería recargable o con el adaptador de 12 V.

## Parte frontal

<img src="/img/fdt/fdt-front.jpg" alt="Parte frontal del FDT: la luz Status arriba a la izquierda, el botón Reset arriba a la derecha, el puerto Force Plate Input en el centro y tres tomas jack abajo: Sync Out, Sync In 1 y Sync In 2." width="450" />

| Elemento | Para qué sirve |
|---|---|
| **Luz Status** | Está encendida mientras el FDT está encendido. No indica nada más. |
| **Botón de reset** (arriba a la derecha) | Reinicia el FDT. Además, al pulsarlo una vez, el FDT admite durante dos minutos el emparejamiento por Bluetooth de un móvil o una tablet nuevos. No lo pulses nunca durante una prueba: corta la grabación. [Bluetooth](/es/hardware/bluetooth/) |
| **Force Plate Input** (entrada de plataformas) | Para el cable de la plataforma 1 (RJ45). Datos y alimentación por un solo cable de red apantallado; probado con 25 m. |
| **Sync Out, Sync In 1, Sync In 2** | Tomas jack de 3,5 mm para compartir una señal de disparo (trigger) con otros equipos de laboratorio. Sync In admite una señal lógica de 0 a 5 V (TTL); Sync Out la reenvía a 3,3 V. [Sincronización y salidas analógicas](/es/hardware/sync-and-analog-outputs/) |

## Parte trasera

<img src="/img/fdt/fdt-back.jpg" alt="Parte trasera del FDT: el interruptor rojo Power arriba a la izquierda, el conector Analog Out arriba a la derecha, tres puertos a la izquierda rotulados Wi-Fi, Service y PC / COM, la toma Power Input (12 V) abajo a la derecha y un código QR que lleva a support.movetrics.com." width="450" />

| Elemento | Para qué sirve |
|---|---|
| **Interruptor Power** | Tiene dos posiciones: encendido (I) y apagado (O). |
| **Analog Out** (DB-25) | Salidas analógicas de ±10 V para las plataformas 1 y 2. [Sincronización y salidas analógicas](/es/hardware/sync-and-analog-outputs/) |
| **PC / COM** | Para el cable USB-C que va al ordenador, al Mac o al dispositivo Android: transmite los datos y carga el FDT desde el dispositivo conectado. |
| **Power Input** (12 V) | Para el adaptador de 12 V suministrado, para cargar y para sesiones largas. |
| **Wi-Fi** y **Service** | Son para nosotros. No los uses salvo que te lo pidamos. |
| **Código QR** | Abre esta web de soporte. |

## Conexiones

- **USB-C** con Movetrics Studio en Windows, la app Movetrics en un Mac, Movetrics Cloud en Chrome, Edge o Brave, o un dispositivo Android con USB OTG.
- **Bluetooth LE** con la app Movetrics en un móvil o una tablet, o con Movetrics Cloud en Chrome, Edge o Brave en un ordenador; un solo dispositivo a la vez.

**Usa una sola conexión a la vez.** Mientras un dispositivo graba, ningún otro puede recibir la transmisión. Cierra la app en el móvil antes de grabar con el ordenador, y al revés.

## Conviene saber

- El FDT lee todas las plataformas con un mismo reloj y pone a cada muestra una marca de tiempo con resolución de 0,1 ms, de modo que las señales de la izquierda y la derecha coinciden exactamente en el tiempo.
- Con una o dos plataformas, el FDT envía 2.000 muestras por segundo de cada una; con tres o más, 1.000.
- Si pasa 5 minutos sin ninguna app conectada y sin grabar, el FDT entra en reposo: apaga las plataformas para ahorrar batería. Mientras la app Movetrics esté abierta y conectada, sigue activo. Por USB-C, se reactiva al conectar desde el software. Por Bluetooth, o si no responde, apágalo y vuelve a encenderlo sin nada encima de las plataformas.
- Las actualizaciones de firmware están firmadas y arrancan en modo de prueba: si una versión nueva no se inicia bien, el FDT vuelve por sí solo a la anterior. [Actualizaciones de software y firmware](/es/service/software-and-firmware-updates/)

Relacionado: [Batería y carga](/es/hardware/battery-and-charging/) · [Conectar las plataformas y el FDT](/es/hardware/connect-plates-and-fdt/)
