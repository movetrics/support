---
title: "Elegir y comprobar la configuración de plataformas"
description: "Abre el editor de configuraciones, conoce todas sus partes, compara la disposición con el suelo, vincula una configuración e importa la disposición desde el FDT."
sidebar:
  order: 6
---

La configuración de plataformas le dice a Studio cuántas plataformas de fuerza usas, dónde está cada una y hacia dónde está orientada. El número de una plataforma no indica por sí solo si es la izquierda o la derecha: eso lo decide la configuración. Cada proyecto está vinculado a una configuración.

## Abre el editor de configuraciones

1. Abre **Database** (base de datos) y pulsa el proyecto.
2. Pulsa **Edit** (editar) junto a **Configuration**. El editor se abre a la derecha.

[![Editor de configuraciones con 11 elementos numerados: lista de configuraciones, icono de cadena, barra de configuraciones, barra de disposición, nombre de la configuración, plano del suelo, plataforma seleccionada, Platform Info, Channels, Calibrate y Floor side.](/img/studio/configuration-editor.webp)](/img/studio/configuration-editor.webp)

1. **Configurations**: todas las disposiciones guardadas.
2. **Icono de cadena**: señala la configuración vinculada al proyecto actual.
3. **Barra de configuraciones**: crear, guardar, clonar, vincular, desvincular, eliminar y cerrar (consulta la tabla de más abajo).
4. **Barra de disposición**: herramientas para colocar y ordenar las plataformas (consulta la tabla de más abajo).
5. **Configuration Name**: el nombre de la configuración.
6. **Suelo**: una cuadrícula vista desde arriba, con **Front** (delante), **Back** (detrás), **Left** (izquierda) y **Right** (derecha).
7. **Plataforma**: gris si no está seleccionada, amarilla si lo está. El punto rojo marca su esquina de referencia.
8. **Platform Info**: los datos de la plataforma seleccionada: ID, posición, orientación (por ejemplo, N), tipo, tamaño y **Thickness** (grosor).
9. **Channels** (canales): las señales que se graban de esta plataforma (**Force X/Y/Z**, **Moment X/Y/Z**, **Sync**).
10. **Calibrate** (calibrar): solo para el servicio técnico de Movetrics. [Más abajo te explicamos por qué](#calibrate-es-para-el-servicio-técnico-de-movetrics)
11. **Floor side** (lado del suelo): el tamaño de la cuadrícula del suelo, por ejemplo 2 m.

Al pulsar otra configuración de la lista (1), solo la ves. El proyecto sigue vinculado a la que tiene el icono de cadena hasta que pulses **Link to current project** (vincular al proyecto actual).

## Las barras de herramientas

| Barra de configuraciones | Qué hace |
|---|---|
| **Create new configuration** (+) | Empieza con un suelo sin plataformas |
| **Save configuration** | Guarda la disposición que ves |
| **Clone configuration** | Copia la disposición que ves |
| **Link to current project** | Convierte la disposición que ves en la configuración del proyecto |
| **Unlink from project** | Quita el vínculo |
| **Delete configuration** | Elimina la disposición que ves |
| **Close this window** (×) | Cierra el editor; si algo ha cambiado, pregunta antes |

| Barra de disposición | Qué hace |
|---|---|
| **Reset tool** (flecha) | El puntero normal: selecciona y mueve plataformas |
| **Move all platforms to top-left corner** | Lleva todas las plataformas a la esquina superior izquierda |
| **Single platform** (1), **Double platform** (2), **Combo platform** (3), **Quad platform** (4) | Coloca ese tipo de plataforma |
| **Custom platform** | Pulsa para colocarla; mantén pulsada la tecla Mayús y arrastra para cambiar el tamaño |
| **Delete platform** | Quita la plataforma seleccionada |
| **Snap to Grid** | Alinea las plataformas con la cuadrícula |
| **Import platform layout from connected controller** | Lee las plataformas desde el FDT (Force Data Terminal) |

## Compara la disposición con el suelo

1. Pulsa cada plataforma en la cuadrícula del suelo. **Platform Info** muestra su número, posición y orientación.
2. Compara el número de cada plataforma con el de la que está en el suelo.
3. Compara la esquina roja con la marca de cada plataforma real.
4. En las pruebas con un pie en cada plataforma, anota qué pie va en cada una.
5. Para la marcha, comprueba el sentido en que se camina respecto a **Front** y **Back**.

Si no coincide, elige la configuración correcta o mueve las plataformas reales hasta que coincidan. [Colocar y orientar las plataformas](/es/hardware/position-and-orient-the-plates/)

## Vincula una configuración al proyecto

1. Pulsa la configuración en la lista (1).
2. Pulsa **Link to current project**. El icono de cadena pasa a esa configuración.
3. Cierra el editor. Al salir de **Database**, pulsa **Save** (guardar) para guardar el proyecto.

## Importa la disposición desde el FDT

Con el FDT conectado, **Import platform layout from connected controller** coloca en el suelo de la pantalla las plataformas que indica el FDT.

1. Pulsa **Create new configuration** (+) para empezar con un suelo sin plataformas, o abre la disposición que quieras sustituir.
2. Pulsa **Import platform layout from connected controller**, el último botón de la barra de disposición.
3. Si ya hay plataformas en el suelo, Studio avisa de que se van a sustituir:

[![Aviso Import from controller: el suelo ya contiene plataformas y la importación las sustituirá. Botones Yes y No.](/img/studio/configuration-import-warning.webp)](/img/studio/configuration-import-warning.webp)

4. Pulsa **Yes** para sustituirlas o **No** para conservar la disposición.
5. Studio lo confirma, por ejemplo con «2 platform(s) imported from controller.» (2 plataformas importadas desde el FDT).
6. Escribe un nombre en **Configuration Name**, compara las posiciones con el suelo y pulsa **Save configuration**.

## Cuando Studio pregunta por cambios sin guardar

Si cierras el editor después de un cambio, aparece «The configuration '…' has unsaved changes. Do you want to save before closing?» (la configuración tiene cambios sin guardar; ¿quieres guardarlos antes de cerrar?). Studio puede preguntarlo aunque solo hayas pulsado alguna plataforma o mirado la lista.

- **Save** guarda la disposición tal como está en pantalla.
- **Discard** (descartar) desecha los cambios. Elígelo siempre que no tuvieras intención de cambiar la disposición.
- **Cancel** vuelve al editor.

## Calibrate es para el servicio técnico de Movetrics

En Studio, la calibración la hace Movetrics: antes de la entrega y en cada TRU Check. Los botones de la ventana **Platform Calibration** cambian la forma en que una plataforma convierte en fuerza la señal de sus sensores, así que no forma parte del uso normal.

[![Ventana Platform Calibration con botones por eje para Force X, Y y Z y tres gráficas en directo.](/img/studio/calibration-window.webp)](/img/studio/calibration-window.webp)

Si la abres por error, ciérrala con la × sin pulsar nada más y, si tienes dudas, dínoslo. [Puesta a cero y calibración: la diferencia](/es/hardware/tare-and-calibration/)

Relacionado: [Colocar y orientar las plataformas](/es/hardware/position-and-orient-the-plates/) · [Crear o elegir un proyecto y un Subject](/es/apps/studio/project-and-subject/)
