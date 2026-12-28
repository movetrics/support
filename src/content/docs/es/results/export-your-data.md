---
title: "Exportar tus datos"
description: "Obtén tus datos brutos y tus resultados de la app, de Studio y de Cloud en CSV, C3D, PDF y MP4."
sidebar:
  order: 6
---

Tus datos son tuyos. Para medir, obtener los cálculos básicos y exportar los datos brutos nunca necesitas una suscripción, y todas las grabaciones conservan sus datos brutos. La tabla explica cómo exportar desde cada programa; los apartados siguientes te ayudan a elegir el formato.

| Desde | Formatos | Cómo |
|---|---|---|
| Movetrics Studio | CSV, C3D, informe en PDF | En **View**, selecciona uno o varios exámenes, pulsa el botón **CSV** o **C3D** y elige una carpeta. El informe en PDF tiene su propio botón para guardarlo. La exportación en CSV crea varios archivos: mantenlos juntos (más abajo se explican). [Exportar, importar y eliminar exámenes](/es/apps/studio/export-import-delete/) |
| App Movetrics | CSV, gráfica en PNG, todo en un ZIP | Abre la grabación, elige **Share recording** (compartir grabación) y después **Data as CSV** (datos en CSV), **Chart as image (PNG)** (gráfica como imagen) o **Everything as ZIP** (todo en un ZIP). En **Team**, **Share as CSV** comparte la tabla. |
| Movetrics Cloud | Resultado en PDF, CSV con todas las métricas, el archivo original, el formato Movetrics y el C3D de tu sistema de cámaras con las plataformas añadidas | Abre la grabación, pulsa **Download** (descargar) y elige **Result as PDF** (resultado en PDF), **Numbers as CSV** (valores en CSV), **Original file** (el archivo tal como se subió), **Movetrics format** (la señal limpia, los eventos y los resultados, para otros programas) o **With your camera's C3D** (con el C3D de tus cámaras). [Añadir las plataformas al C3D de un sistema de cámaras](/es/results/combine-with-camera-c3d/) |
| Capture (medir en el navegador) | Informe en PDF, libro de Excel, CSV, datos brutos en ZIP | Abre la grabación en **Recordings** (grabaciones) y elige **Report (PDF)** o **Download**. Para obtener un C3D, envía la grabación a Cloud y descárgalo allí. [Medir en el navegador con Capture](/es/apps/cloud-live-capture/) |

<div class="mt-shots not-content">
<figure><a href="/img/app/share-recording_en.webp"><img src="/img/app/share-recording_en.webp" alt="El menú Share recording, con las opciones Data as CSV, Chart as image (PNG) y Everything as ZIP." width="618" height="1338" loading="lazy" /></a><figcaption>App Movetrics (Android): Share recording</figcaption></figure>
</div>

## Qué formato usar en cada caso

- **CSV** se abre en Excel, Numbers, Google Sheets, Python, MATLAB y R. Tiene una columna por canal y una fila por muestra, con el tiempo. Studio crea un archivo `-channels.csv` con los valores, otro `-details.csv` con los datos del examen y, en las versiones más recientes, un `-configuration.csv` con la disposición de las plataformas.
- **C3D** es el archivo estándar de los programas de análisis del movimiento, como OpenSim y Visual3D. Si además registras marcadores con un sistema de cámaras, Cloud puede incluir tus plataformas en el C3D de ese sistema. [Añadir las plataformas al C3D de un sistema de cámaras](/es/results/combine-with-camera-c3d/)
- **PDF** es un informe para compartir con otra persona. [Compartir informes y archivos con seguridad](/es/results/export-pdf-safely/)
- **MP4** es el vídeo, si lo grabaste.

## Unidades y ejes

Las fuerzas se dan en newtons (N); los momentos, en newton-metros (N·m); el centro de presiones, en metros desde el centro de la plataforma, y el tiempo, en segundos según el reloj del propio FDT (Force Data Terminal). Si se pierden datos por el camino, el hueco se conserva en los datos brutos. Movetrics Cloud y Capture pueden completar un hueco muy corto para calcular un resultado o crear un archivo C3D y, cuando lo hacen, lo indican. Más detalles para analistas: [Nombres, unidades y ejes](https://developers.movetrics.com/concepts/units-and-axes/).

## Excel, Python, MATLAB

Si quieres actualizar una hoja de cálculo con un solo clic o trabajar con los datos en tus propios scripts, consulta [developers.movetrics.com](https://developers.movetrics.com/).
