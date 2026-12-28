---
title: "Bluetooth no conecta"
description: "La app Movetrics no encuentra el FDT, no se empareja o pierde la conexión."
sidebar:
  order: 2
---

Esta página te ayuda si la app Movetrics no encuentra el FDT (Force Data Terminal), no se empareja o pierde la conexión una y otra vez. Después de cada paso, intenta conectar de nuevo.

## Prueba en este orden

1. **El FDT, encendido y cerca.** Enciéndelo y ten el móvil o la tablet a pocos metros, sin nada grande en medio. El FDT entra en reposo tras 5 minutos sin uso: apágalo y vuelve a encenderlo.
2. **Bluetooth y permisos.** Bluetooth tiene que estar activado y la app Movetrics debe tener permiso para usarlo. En Android necesita además el permiso «Dispositivos cercanos» («Ubicación» en versiones anteriores). Compruébalo en los ajustes del móvil: Aplicaciones, Movetrics, Permisos.
3. **Ningún otro dispositivo conectado.** El FDT solo se conecta a un dispositivo a la vez. Cierra la app Movetrics en los demás móviles y tablets, y cierra Studio o Cloud en los ordenadores conectados por USB.
4. **El FDT correcto.** Todos los FDT aparecen como **Movetrics-BLE** (en la app para Android, como **F1-3D** y cuatro caracteres). Si tienes varios, apaga los demás y conecta de nuevo desde **Home**, en la app.
5. **Emparejamiento.** Un móvil que nunca se ha conectado tiene que emparejarse: pulsa **una vez el botón de reset** del FDT, conecta antes de que pasen dos minutos y acepta **Pair** (emparejar). El FDT recuerda tres dispositivos; al emparejar un cuarto, olvida el más antiguo. [Conectar por Bluetooth](/es/hardware/bluetooth/)
6. **Un emparejamiento antiguo.** Si Movetrics-BLE figura como emparejado en el móvil, pero la app no puede usarlo, elimínalo en los ajustes de Bluetooth del móvil («Omitir dispositivo» u «Olvidar»), pulsa una vez el botón de reset y vuelve a emparejar.
7. **Reinicia los dos.** Cierra la app del todo, desactiva y activa Bluetooth, apaga y enciende el FDT y abre la app.
8. **Empieza de cero.** Si pulsas el botón de reset dos veces en menos de diez segundos, el FDT olvida todos los dispositivos. Después, elimina Movetrics-BLE en cada móvil y emparéjalos de nuevo, con una pulsación por móvil.

## Mensajes de la app para Android

La app indica en rojo, en **Home**, qué falta.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-off_en.webp"><img src="/img/app/bluetooth-off_en.webp" alt="Pantalla Home con el mensaje «Turn on Bluetooth, then try again.» (activa Bluetooth e inténtalo de nuevo)." width="618" height="864" loading="lazy" /></a><figcaption>Activa Bluetooth y vuelve a pulsar Connect (conectar)</figcaption></figure>
<figure><a href="/img/app/cannot-connect_en.webp"><img src="/img/app/cannot-connect_en.webp" alt="Pantalla Home con el mensaje «Couldn't connect to the F1-3D. Try again.» (no se ha podido conectar con la F1-3D; inténtalo de nuevo)." width="618" height="864" loading="lazy" /></a><figcaption>Apaga y enciende el FDT sin nada encima de las plataformas, acércate e inténtalo de nuevo</figcaption></figure>
</div>

:::caution
No pulses el botón de reset durante una grabación: el FDT se reinicia y la grabación termina.
:::

## La conexión se corta durante una grabación

- Acerca el móvil y evita que haya personas u objetos metálicos entre el móvil y el FDT.
- Deja la app abierta y la pantalla encendida. Algunos móviles interrumpen el Bluetooth de las apps en segundo plano: desactiva el ahorro de batería para la app Movetrics.
- Si se sigue cortando, usa un cable USB-C, siempre que tu dispositivo lo admita.

## Si sigue sin funcionar

[Contacta con soporte](/es/contact/) e indica el modelo del móvil y su versión del sistema, la versión de la app y el texto exacto que aparece en la pantalla.
