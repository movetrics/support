---
title: "Importar archivos"
description: "Lleva a Movetrics Cloud grabaciones de Movetrics Studio, de la app o de plataformas de fuerza de otros fabricantes."
sidebar:
  order: 13
---

Movetrics Cloud lee grabaciones de Movetrics y de la mayoría de las demás plataformas de fuerza:

- Tablas de texto: CSV, TSV, TXT y otras exportaciones de texto
- Excel: XLS y XLSX
- C3D

1. Abre Movetrics Cloud y elige **Upload** (subir) en la parte superior, o arrastra los archivos a la página.
2. Selecciona uno o varios archivos.
3. Comprueba lo que ha reconocido Cloud: las plataformas, los canales, las unidades y la frecuencia de muestreo. Cloud deduce los ejes y los signos a partir de las fuerzas cuando solo hay una interpretación físicamente posible, y te pregunta únicamente lo que el archivo no permite saber. Siempre que puede, te recomienda la respuesta correcta: elígela, salvo que sepas que es otra. Si te pregunta por la unidad de fuerza, cada opción muestra cuánto pesaría en esa unidad la persona que está de pie, por ejemplo «Newtons (N), standing load 66 kg» (newtons, 66 kg con la persona de pie). Elige la que dé el peso real de la persona.
4. Asigna la grabación a una persona y a una prueba.

Cloud reconoce las exportaciones del software de varios fabricantes de plataformas de fuerza y lee de ellas las plataformas, los lados y el centro de presiones. En los archivos con dos plataformas, la pestaña **Graphs** (gráficas) muestra cada pie si el archivo indica qué plataforma era la izquierda y cuál la derecha; si no lo indica, muestra **Plate 1** y **Plate 2**.

## Si un archivo tiene filas dañadas

En algunas exportaciones hay caracteres que se desplazan al otro lado de las comas y unas pocas filas dejan de poder leerse. Si el archivo incluye su propio total (por ejemplo, una fuerza total junto a las columnas izquierda y derecha), Cloud recupera una fila dañada solo cuando hay exactamente una lectura que coincide con ese total. Las filas que no puede comprobar se descartan. En la pestaña **Graphs** se indica cuántas se han reparado y a qué se deben los huecos que queden.

Si al importar en su día un archivo de otro fabricante no apareció ningún resultado, había huecos o faltaba el centro de presiones, vuelve a subirlo: ahora Cloud lo lee mejor.

## Si Cloud rechaza un archivo

- Los archivos de algunos fabricantes guardan valores brutos del sensor que solo se pueden convertir en newtons con su propio archivo de calibración. Cloud los rechaza y explica el motivo; en ese caso, exporta el archivo en newtons desde el software del fabricante.
- Si necesitas un formato que Cloud no reconoce, envíanos un archivo de ejemplo, sin nombres de personas, a [support@movetrics.com](mailto:support@movetrics.com).

## Desde Movetrics Studio

Al exportar en CSV, Studio crea varios archivos por examen, y todos empiezan por el mismo nombre. Súbelos juntos y Cloud los leerá como una sola grabación:

1. En Studio, exporta el examen en CSV. [Cómo exportar desde Studio](/es/apps/studio/export-import-delete/#exporta-en-csv)
2. En Cloud, elige **Upload** y selecciona a la vez **todos los archivos de ese examen**: el `-channels.csv` y, junto a él, el `-details.csv` y también el `-configuration.csv`, si tu versión de Studio lo ha creado.
3. Cloud los agrupa en una sola grabación y no te hace preguntas de configuración. Lee la frecuencia de muestreo de los archivos y la disposición de las plataformas del `-configuration.csv`.

- No importa a qué puertos del FDT (Force Data Terminal) estuvieran conectadas las plataformas.
- Con el `-configuration.csv`, un par de plataformas F1-3D S muestra cada pie en la pestaña **Graphs**.
- Si subes solo un `-details.csv` o un `-configuration.csv`, Cloud te pide que lo subas junto con su `-channels.csv`.
- Si al importar hace tiempo una grabación de Studio te aparecieron preguntas de configuración, o si solo muestra una plataforma, vuelve a subirla con todos sus archivos.

También puedes importar los archivos C3D que exporta Studio.

## Desde la app Movetrics

En la app Movetrics, tú decides cuándo subir las grabaciones a Cloud.

Cuando hayas importado un salto, consulta [Revisar y corregir un salto en Cloud](/es/apps/cloud-check-a-jump/).
