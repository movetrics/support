---
title: "El informe no se genera o no se abre"
description: "Qué significa cada mensaje, cómo volver a intentarlo con el examen guardado y cuándo contactar con nosotros."
sidebar:
  order: 10
---

**Generate report** (generar informe) envía el examen seleccionado al servicio de informes de Movetrics; por eso necesita internet. Todo lo demás en Studio funciona sin conexión, y el examen sigue guardado pase lo que pase con el informe. Nunca repitas una medición porque haya fallado un informe.

## Lee primero la barra de estado

Después de pulsar **Generate report**, Studio indica qué ha pasado en la barra de estado, abajo a la izquierda.

[![La pestaña View después de pulsar Generate report: el botón Generate report lleva el número 1 y el mensaje de la barra de estado «Backend error: SSL handshake failed: The certificate has expired», el 2.](/img/studio/report-certificate-error.webp)](/img/studio/report-certificate-error.webp)

| Mensaje | Qué significa | Qué hacer |
|---|---|---|
| «Backend error: SSL handshake failed: The certificate has expired» | Ha caducado el certificado de seguridad del servicio de informes. El problema es nuestro, no de tu ordenador. | No tienes que arreglar nada en tu ordenador. [Contacta con soporte](/es/contact/) y vuelve a intentarlo cuando te confirmemos que está resuelto. |
| Cualquier otro «Backend error» (error del servidor) | Studio ha conectado con el servicio de informes, pero este ha devuelto un error. | Inténtalo una vez más. Si se repite, envía a soporte el texto exacto. |
| No pasa nada o no se abre **Report** | Studio no ha podido conectar con el servicio de informes, casi siempre porque el ordenador no tiene internet. | Comprueba la conexión a internet e inténtalo una vez más. |

### El mismo mensaje justo después de una prueba

Si la barra de estado de **Measure** muestra el mismo mensaje «Backend error» justo después de una prueba guiada, el examen está guardado de todos modos. Pulsa **View** para abrirlo. [Cuando termina la prueba](/es/apps/studio/measurement-wizard/#cuando-termina-la-prueba)

## Vuelve a intentarlo

1. Espera a que termine el intento en curso. Mientras tanto, no inicies ninguna prueba ni cierres Studio.
2. Comprueba que el ordenador tiene conexión a internet.
3. En **View**, pulsa una vez el examen. **Generate report** aparece en gris si hay varios exámenes seleccionados.
4. Pulsa **Generate report** una sola vez y espera.
5. Cuando se abra **Report**, comprueba que corresponde al examen seleccionado y guárdalo con **Save the current report to a file** (guardar el informe actual en un archivo).

## Contacta con soporte si

- El mismo mensaje vuelve a aparecer tras un intento más.
- El informe se abre, pero no corresponde al examen seleccionado.

Envíanos el mensaje exacto de la barra de estado, la hora, el tipo de examen y la versión de Studio, que verás en **Preferences** › **About**. En las capturas de pantalla, tapa el nombre del Subject.

![Home, Database, Measure, View y Preferences funcionan sin conexión. Solo Generate report necesita internet. Sin conexión, el examen sigue guardado; vuelve a intentarlo más tarde.](/img/diagrams/studio-offline.es.svg)

Relacionado: [Generar y guardar un informe](/es/results/generate-and-save-a-report/) · [Prepara bien tu consulta a soporte](/es/contact/prepare-a-support-request/)
