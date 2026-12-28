---
title: "Preferences, ajuste por ajuste"
description: "Todos los ajustes de la pestaña Preferences de Studio: qué hace cada uno, cuál es su valor habitual y cuándo cambiarlo."
sidebar:
  order: 13
---

En **Preferences** están los ajustes de Studio. Ningún cambio se aplica hasta que reinicias el programa: pulsa **Exit** (salir), deja las plataformas de fuerza sin nada encima y vuelve a abrir Studio.

[![La pestaña Preferences con nueve números que señalan el aviso de reinicio, el idioma, OpenGL, el puerto serie, USB, los ajustes de filtro, las conexiones inalámbricas y analógica, las opciones de GUI y About.](/img/studio/preferences.webp)](/img/studio/preferences.webp)

1. **Aviso**: «Changes to the settings below will require a restart of the program to take effect.» (para que se apliquen los cambios en estos ajustes hay que reiniciar el programa)
2. **Language** (idioma)
3. **OpenGL hardware support** (compatibilidad con OpenGL por hardware)
4. **Serial** › **Port** (puerto serie)
5. **USB**
6. **Filter settings** (ajustes de filtro)
7. **WiFi**, **Bluetooth**, **Analogic** (conexión analógica)
8. Opciones de **GUI** (interfaz)
9. **About** (acerca de): la versión instalada de Studio

## Idioma

Elige **English**, **Deutsch**, **Español de España**, **Français** o **Italiano** y reinicia Studio.

## Conexiones

| Ajuste | Valor habitual | Qué es |
|---|---|---|
| **USB** › **Enable** (activar) | Marcado, no se puede cambiar | Studio se comunica con el FDT (Force Data Terminal) por USB-C. |
| **Serial** › **Port** | El puerto del FDT, por ejemplo COM3 | El puerto de Windows del FDT conectado. Se rellena al conectar el FDT; si no está conectado, la lista no muestra nada. |
| **WiFi** › **Enable** | Desactivado | Déjalo desactivado salvo que te pidamos cambiarlo. |
| **Bluetooth** › **Enable** | Desactivado | Déjalo desactivado salvo que te pidamos cambiarlo. |
| **Analogic** › **Enable** | Desactivado | Déjalo desactivado salvo que te pidamos cambiarlo. |
| **OpenGL hardware support** › **Enable** | Desactivado | Permite que Studio dibuje con la tarjeta gráfica del ordenador. Déjalo desactivado salvo que te pidamos cambiarlo. |

## Ajustes de filtro

Cada prueba tiene su propia frecuencia de muestreo y su propia frecuencia de corte del filtro.

| Prueba | Samples rate | Cutoff |
|---|---|---|
| CMJ, drop jump (DJ), squat jump (SJ), marcha, levantarse de la silla (sit to stand, STS) | 1.000 sps | 200 Hz |
| Equilibrio | 2.000 sps | 200 Hz |
| Grabación libre | 500 sps | 50 Hz |

Estos son los valores habituales.

- **Samples rate** (frecuencia de muestreo): cuántos valores graba Studio por segundo (sps). Opciones: 250, 500, 1.000 o 2.000 sps.
- **Cutoff** (frecuencia de corte): la frecuencia del filtro paso bajo. El filtro suaviza todo lo que varía más rápido que esa frecuencia. Opciones: 10, 20, 30, 50, 100 o 200 Hz.
- **Reset** (×): devuelve la fila de esa prueba a sus valores habituales.

Cambia estos valores solo si tu protocolo pide otros, y usa los mismos en todos los exámenes que quieras comparar. Anota cualquier cambio en las notas del examen.

## Opciones de GUI

| Opción | Valor habitual | Qué hace |
|---|---|---|
| **Enable tooltips** | Activado | Muestra una etiqueta breve al dejar el ratón sobre un botón. |
| **Use decimal points instead of commas** | Activado | Muestra los números con punto decimal: 1.5 en lugar de 1,5. |
| **Plot with lines instead of dots** | Activado | Dibuja las señales con líneas en lugar de puntos. |
| **Display subject window** | Activado | Abre Subject Display en cada prueba. [La ventana Subject Display](/es/apps/studio/subject-display/) |
| **3D view in subject window** | Activado | Muestra las plataformas en Subject Display. |

## About

**About** muestra el nombre del programa, la versión instalada y NUR Engineering GmbH. Indícanos la versión cuando contactes con soporte. [Ver las versiones instaladas](/es/apps/studio/find-installed-versions/)

Relacionado: [Empieza aquí con Movetrics Studio](/es/apps/studio/start-here/) · [Preguntas y respuestas sobre Studio](/es/apps/studio/faq/)
