---
title: "Conectar por Bluetooth"
description: "Empareja un móvil o una tablet con el FDT, vuelve a conectarlo más adelante y añade o quita dispositivos."
sidebar:
  order: 10
---

La app Movetrics se conecta al FDT (Force Data Terminal) sin cables, por Bluetooth Low Energy (LE), desde un iPhone, un iPad o un dispositivo con Android 8.0 o posterior. El FDT solo admite un dispositivo conectado a la vez.

¿Mides con un ordenador? Movetrics Cloud también se conecta por Bluetooth, en Chrome, Edge o Brave. [Medir en el navegador con Capture](/es/apps/cloud-live-capture/#conecta-las-plataformas)

## La primera vez: empareja el dispositivo

Por seguridad, el FDT solo acepta órdenes de los móviles y tablets con los que está emparejado. Admite un emparejamiento nuevo durante dos minutos:

- al encenderlo, si todavía no se ha emparejado ningún dispositivo, o
- después de **pulsar una vez el botón de reset**.

1. Enciende el FDT cerca del móvil o la tablet, sin nada encima de las plataformas de fuerza.
2. Si ya se había emparejado otro dispositivo, pulsa **una vez el botón de reset** del FDT. En unos segundos se reinicia y admite emparejamientos durante dos minutos.
3. Activa el Bluetooth y abre la app Movetrics. En **Home**, pulsa **Use Bluetooth** (en Android: **Change**, luego **Use Bluetooth** y después **Connect**). Elige el FDT en la lista. Aparece como **Movetrics-BLE**; en la app para Android, como **F1-3D** y cuatro caracteres.
4. Cuando el móvil te pregunte si quieres emparejarlo con Movetrics-BLE, acepta (**Enlazar** en iPhone y iPad, **Vincular** en Android).
5. Se abre la vista en directo: el emparejamiento ha terminado.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-menu_en.webp"><img src="/img/app/bluetooth-menu_en.webp" alt="El menú Change de Home, con las opciones Use USB-C y Pair other plates." width="618" height="864" loading="lazy" /></a><figcaption>Con Change pasas de Bluetooth a cable y al revés</figcaption></figure>
<figure><a href="/img/app/bluetooth-pick_en.webp"><img src="/img/app/bluetooth-pick_en.webp" alt="La lista Choose your F1-3D, con un FDT encontrado y el botón Rename al lado." width="618" height="1338" loading="lazy" /></a><figcaption>Elige tu FDT en la lista</figcaption></figure>
<figure><a href="/img/app/connected_en.webp"><img src="/img/app/connected_en.webp" alt="Home después de conectar: Start training y Disconnect." width="618" height="1104" loading="lazy" /></a><figcaption>Conectado</figcaption></figure>
</div>

## A partir de entonces

Enciende el FDT y abre la app: se vuelve a conectar al FDT que ya conoce, sin preguntar nada. En Android, pulsa **Connect**.

## Varios móviles o tablets

Un FDT recuerda **tres** dispositivos. Para añadir uno, cierra la app en los demás, pulsa una vez el botón de reset y empareja el nuevo antes de que pasen dos minutos. Si emparejas un cuarto, el FDT olvida el más antiguo sin avisar.

En Android también puedes añadir un móvil sin tocar el botón de reset: en uno que ya esté conectado, abre **Lab**, luego **Plate software** (software de las plataformas), y pulsa **Add another phone** (añadir otro móvil).

## Empezar de cero

Si **pulsas el botón de reset dos veces en menos de diez segundos**, el FDT olvida todos los dispositivos emparejados. Después, en cada móvil o tablet, abre los ajustes de Bluetooth, elige **Movetrics-BLE**, haz que el dispositivo lo olvide (**Omitir dispositivo** en iPhone y iPad) y empareja de nuevo como se explica arriba.

## Conviene saber

- **No pulses nunca el botón de reset durante una prueba.** Reinicia el FDT y corta la grabación.
- **Solo un dispositivo a la vez.** Si el FDT ya está transmitiendo a Studio o a Cloud por USB, la app no puede conectarse hasta que termine esa grabación.
- **Varios FDT en una sala.** Todos aparecen como Movetrics-BLE. Para no equivocarte, empareja con un solo FDT encendido. Si más adelante quieres cambiar a otro, apaga el que usabas, enciende el otro y vuelve a conectar en **Home**. La app para Android muestra cada FDT como **F1-3D** y cuatro caracteres, y con **Rename** (cambiar nombre) puedes llamarlo, por ejemplo, «Sala de entrenamiento».
- **Alcance.** Deja el móvil a pocos metros del FDT, sin obstáculos entre los dos. Las personas, las paredes y el metal reducen el alcance.
- **Frecuencia de muestreo.** Con dos plataformas, Bluetooth transmite 2.000 muestras por segundo.

¿No funciona? [Bluetooth no conecta](/es/troubleshooting/bluetooth-does-not-connect/).
