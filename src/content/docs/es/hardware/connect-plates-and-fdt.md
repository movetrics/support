---
title: "Conectar las plataformas y el FDT"
description: "Cómo se conectan los cables de plataforma, el cable USB-C y el adaptador de corriente, con una plataforma o con varias."
sidebar:
  order: 4
---

![La plataforma 1 se conecta al FDT (Force Data Terminal) con un cable de red apantallado; la plataforma 2, a la plataforma 1, y así sucesivamente. El FDT se conecta a un ordenador por USB-C, o a un móvil o una tablet por Bluetooth.](/img/diagrams/connect-plates.es.svg)

## Los cables de plataforma

Un solo cable de red apantallado con conectores RJ45 lleva a cada plataforma de fuerza los datos y la alimentación. Las plataformas se conectan en cadena («daisy chain»): **al FDT (Force Data Terminal) solo se conecta la plataforma 1**; la 2 se conecta a la 1, la 3 a la 2, y así sucesivamente. El FDT, a su vez, se conecta al ordenador con el cable USB-C, o a un móvil o una tablet por Bluetooth.

1. Apaga el FDT.
2. Une el puerto RJ45 del FDT a la plataforma 1 con un cable de plataforma.
3. Conecta la plataforma 2 a la plataforma 1 y cada una de las siguientes a la anterior. Ninguna otra plataforma se conecta al FDT.
4. Empuja cada conector hasta oír el clic. Para comprobar que está bien sujeto, tira con suavidad del conector, no del cable.
5. Extiende los cables en el suelo, sin tensarlos ni doblarlos en ángulo, lejos de las zonas de paso y de aterrizaje.

Como repuesto sirve cualquier cable de red estándar, siempre que sea **apantallado** (con la marca STP, FTP o S/FTP). La longitud total del cableado puede ser de hasta 25 m.

## El dispositivo

- **Ordenador, Mac o dispositivo Android por cable:** une el puerto USB-C del FDT al dispositivo con el cable USB-C suministrado.
- **Móvil o tablet por Bluetooth:** no necesitas cable. [Conectar por Bluetooth](/es/hardware/bluetooth/).

## La alimentación

El FDT funciona con su batería. En sesiones largas o con la batería baja, conecta el adaptador de 12 V. El FDT también se carga por USB-C desde el ordenador al que esté conectado. [Batería y carga](/es/hardware/battery-and-charging/).

## Y después

Enciende el FDT sin nada encima de las plataformas y abre la app. Si no encuentra el FDT, consulta [No se detecta el FDT](/es/troubleshooting/fdt-not-detected/).

:::caution[Puertos que no son para las plataformas]
No conectes nunca el cable de plataforma al puerto de red de un ordenador ni a los otros puertos del FDT. Y al puerto de plataformas RJ45 no conectes nunca nada que no sea una plataforma Movetrics: ese cable también lleva corriente.
:::
