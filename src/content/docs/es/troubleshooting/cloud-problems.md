---
title: "Problemas con Movetrics Cloud"
description: "Códigos de inicio de sesión, subidas, mediciones en el navegador y páginas que no cargan."
sidebar:
  order: 13
---

Busca aquí lo que te ocurre. La mayoría de los problemas con Cloud tienen que ver con el inicio de sesión, la conexión del navegador con el FDT (Force Data Terminal) o las subidas.

## Inicio de sesión

**El código no llega.** Mira en el correo no deseado y en las demás pestañas del buzón, comprueba la dirección de correo y pide un código nuevo; solo funciona el último. Si no llega ninguno, puede que esa dirección aún no tenga acceso: [solicítalo](/es/apps/cloud-sign-in/#acceso). Quizá tu departamento de informática tenga que autorizar los correos de movetrics.com. [Iniciar sesión en Movetrics Cloud](/es/apps/cloud-sign-in/)

**El código no se acepta.** Cada código sirve una sola vez y caduca a los 10 minutos. Pide otro.

## Medir en el navegador

**El FDT no aparece.** Usa Chrome, Edge o Brave en un ordenador y conecta el FDT con un cable USB-C o por Bluetooth. Cierra la app Movetrics en los móviles y Studio en el ordenador, y elige el FDT cuando el navegador te lo pida. [No se detecta el FDT](/es/troubleshooting/fdt-not-detected/)

**«This browser cannot reach the plates»** (este navegador no puede conectarse a las plataformas). Abre la página en Chrome, Edge o Brave, en un ordenador. Ni Safari ni ningún navegador del iPhone o el iPad pueden conectarse al FDT.

**«Another program is using the plates»** (otro programa está usando las plataformas) o **«The FDT is busy»** (el FDT está ocupado). Cierra Movetrics Studio en el ordenador y la app Movetrics en todos los móviles. Capture continúa solo.

**«The plates are used in another tab»** (las plataformas se están usando en otra pestaña). Sigue en esa pestaña o trae las plataformas a esta.

**«The FDT does not know this computer yet»** (el FDT aún no conoce este ordenador). Se refiere al Bluetooth. Pulsa una vez el botón de reset del FDT y elige **Try now** (probar ahora) antes de que pasen dos minutos. Si el ordenador te pide emparejar el dispositivo, acepta.

**«Bluetooth is off»** (el Bluetooth está desactivado), **pero está activado.** En Brave, el Bluetooth para los sitios web está bloqueado hasta que lo permites: [actívalo una vez](/es/apps/cloud-live-capture/#bluetooth-en-brave-actívalo-una-vez). En un Mac, abre también **Ajustes del Sistema > Privacidad y seguridad > Bluetooth** y comprueba que tu navegador tiene permiso. Para medir enseguida, usa el cable.

**El FDT no está en la lista de Bluetooth.** Enciéndelo y acércate. Mientras otro dispositivo lo use por Bluetooth, no aparecerá.

**«The FDT finds no plate»** (el FDT no encuentra ninguna plataforma). Revisa los cables entre el FDT y las plataformas; después apaga el FDT y enciéndelo sin nada encima de ellas.

**«Readings are missing»** (faltan lecturas) o **«The plates have gone quiet»** (las plataformas no envían datos). Por Bluetooth, acércate al FDT o usa el cable. Con el cable, revisa los conectores de las plataformas. [Huecos o saltos en los datos](/es/troubleshooting/gaps-in-the-data/)

**Una grabación no está en Cloud.** Las grabaciones se quedan en el navegador donde se hicieron hasta que las envías. Abre Capture en el mismo ordenador y el mismo navegador, inicia sesión con la misma cuenta, busca la grabación en **Recordings** (grabaciones) y elige **Send** (enviar). Si pone **Stays on this computer** (se queda en este ordenador), no se puede enviar a Cloud, por ejemplo porque se hizo solo con la cámara: guárdala como archivo.

## Subir e importar

**Una subida no avanza.** Deja la pestaña abierta hasta que termine: si la cierras, se pierde el archivo que aún se estaba subiendo. Comprueba la conexión a internet; los archivos grandes tardan más.

**Una exportación de Studio pide datos de configuración, aparece como grabación vacía o muestra solo una plataforma.** Lo más probable es que hayas subido solo una parte. Sube juntos todos los archivos del examen: el `-channels.csv`, su `-details.csv` y su `-configuration.csv`. Antes, elimina la importación anterior. [Importar desde Studio](/es/apps/cloud-import-files/#desde-movetrics-studio)

**Un archivo importado se rechaza.** Consulta [Importar archivos](/es/apps/cloud-import-files/). Si crees que el formato debería funcionar, envíanos un ejemplo sin nombres de personas.

## Resultados y páginas

**Falta un resultado o no parece correcto.** Abre la grabación: cada resultado indica su método y su versión. Comprueba la prueba, la persona y la disposición de las plataformas. [Un resultado no parece correcto](/es/troubleshooting/result-looks-implausible/)

**Falta un valor de balanceo en una prueba de pie antigua.** Elige **Update the result** (actualizar el resultado) en su **Overview** (resumen). Cloud descarta ahora el ruido y los momentos de subir y bajar, y vuelve a mostrar el balanceo en cuanto se actualiza el resultado. [Actualiza resultados anteriores](/es/apps/cloud-check-a-jump/#actualiza-resultados-anteriores)

**Una página no carga.** Vuelve a cargarla y, si no funciona, prueba en una ventana de incógnito (solo para ver resultados, no para medir: no conserva las grabaciones). Si Movetrics Cloud no funciona para nadie, ya lo sabemos y lo estamos resolviendo; si se alarga, escribe a [support@movetrics.com](mailto:support@movetrics.com).
