---
title: "Medir en el navegador con Capture"
description: "Conecta el FDT por USB-C o Bluetooth, configura tus plataformas una sola vez y haz una prueba guiada en Chrome, Edge o Brave, sin instalar nada."
sidebar:
  order: 12
---

**Capture** es la página de medición de Movetrics Cloud. Pone a cero las plataformas de fuerza, pesa a la persona y la guía durante la prueba, todo de forma automática, y muestra el resultado al momento. Funciona en un ordenador con **Chrome, Edge o Brave**.

Entra en [beta.movetrics.com/capture](https://beta.movetrics.com/capture) o elige **Capture** en el menú de Movetrics Cloud. Puedes medir sin cuenta: las grabaciones se quedan entonces en este navegador y puedes guardarlas como archivos. Para conservarlas en Movetrics Cloud o para obtener un archivo C3D necesitas [acceso a Movetrics Cloud](/es/apps/cloud-sign-in/#acceso).

¿No tienes las plataformas a mano? Elige **Try it without plates** (probar sin plataformas) y una persona simulada te enseñará todos los pasos. Los resultados simulados aparecen marcados y nunca se envían a Cloud.

## Conecta las plataformas

1. Enciende el FDT (Force Data Terminal) sin nada encima de las plataformas. Cierra Studio y también la app Movetrics en todos los móviles: solo un dispositivo a la vez puede usar el FDT.
2. En Capture, elige **Connect the plates** (conectar las plataformas) e indica cómo está conectado el FDT:
   - **Con el cable:** enchufa el cable USB-C y elige **Connect with the cable**. Selecciona el FDT en la lista del navegador. Suele ser la única entrada, por ejemplo «USB Serial Port» o «FT232R USB UART». El navegador recuerda esta elección.
   - **Por Bluetooth:** quédate cerca del FDT y elige **Connect over Bluetooth**. En la lista del navegador, selecciona **Movetrics-BLE**. Capture te pide entonces que presiones una de tus plataformas con la mano. Si el valor en pantalla cambia al presionar, es tu FDT: elige **Yes, it follows** (sí, cambia).
3. Si Capture muestra «The FDT does not know this computer yet» (el FDT aún no conoce este ordenador), pulsa una vez el botón de reset del FDT y elige **Try now** (probar ahora) antes de que pasen dos minutos. Si el ordenador te pide emparejar el dispositivo, acepta.

Siempre que puedas, usa el cable. Es la conexión más estable y, además, carga el FDT.

### Bluetooth en Brave: actívalo una vez

Brave bloquea el Bluetooth para los sitios web hasta que lo permitas. Capture muestra entonces «Bluetooth is off» (el Bluetooth está desactivado), aunque esté activado en el ordenador. Para activarlo:

1. Copia `brave://flags/#brave-web-bluetooth-api` en la barra de direcciones de Brave y pulsa Intro.
2. Pon la entrada resaltada, **Web Bluetooth API**, en **Enabled** (activado).
3. Reinicia Brave con el botón de la parte inferior de la página.
4. Vuelve a abrir Capture y elige **Connect over Bluetooth**.

Chrome y Edge no necesitan este ajuste en Windows ni en un Mac. Si ahí también aparece «Bluetooth is off», consulta [Medir en el navegador](/es/troubleshooting/cloud-problems/#medir-en-el-navegador).

## Configura tus plataformas, solo la primera vez

Pon las plataformas en el suelo, en el lugar donde vayas a medir. La primera vez, Capture te pregunta su tamaño, **Large** (grande, 35 × 60 cm) o **Small** (pequeña, 28 × 40 cm), y cómo están colocadas. Con dos plataformas puedes elegir entre:

- **Side by side** (una al lado de la otra): para saltos, sentadillas y pruebas en las que la persona está de pie.
- **One behind the other** (una detrás de otra): para caminar.
- **Staggered** (escalonadas): para caminar, si el pie izquierdo siempre va primero.
- **They lie in another way** (colocadas de otra forma): giradas o en una escalera. En este caso, las dibujas tú.

En las tres primeras, mide la distancia de borde a borde, escríbela y elige **Like this** (así). Con **Staggered**, escribe también a qué distancia lateral está la plataforma delantera respecto a la trasera. Después indica sobre qué están apoyadas las plataformas y pisa cada una cuando la página te lo pida: así aprende Capture cuál es cuál. Estos datos quedan guardados para el lugar donde mides.

¿Has cambiado las plataformas de sitio para una prueba de marcha? Antes del siguiente salto, Capture te pide que vuelvas a ponerlas una al lado de la otra.

Una vez al día, Capture pregunta **Is everything placed as last time?** (¿está todo colocado como la última vez?). Elige **No, set up again** (no, configurar de nuevo) si se han intercambiado la izquierda y la derecha o si has girado una plataforma. Si ha cambiado la distancia o la disposición, abre el menú de las plataformas, en la parte superior, elige **Change** (cambiar) junto a **The floor** (el suelo) y luego **The plates were moved** (se han movido las plataformas).

## Haz una prueba

1. En **Tests**, elige una prueba: por ejemplo, un salto, una prueba de equilibrio o de fuerza, una sentadilla, levantarse de la silla (sit to stand) o, para cualquier otra cosa, **Free recording** (grabación libre).
2. Elige **Add a person** (añadir una persona) y escribe un nombre o un código, o mide sin nombre.
3. La persona se sube y sigue las instrucciones en letra grande. La prueba empieza, cuenta y termina sola. Si un intento no es válido, Capture te dice por qué. Con **Free recording** es distinto: pulsa **Record** para empezar a grabar y **Stop** para terminar.
4. Lee el resultado: primero aparece el valor principal; si no hay ninguno, Capture explica por qué. **Report (PDF)** crea un informe. Con **Download** (descargar) obtienes un libro de Excel, la tabla de fuerzas (CSV) o los datos brutos (ZIP).

**Live** (en directo) muestra la fuerza sin hacer ninguna prueba.

## Mira un resultado en detalle

- **Reproduce el movimiento.** Debajo del resultado, pulsa **Play**, o pulsa una fase del movimiento, como la fase de propulsión de un salto, para ver solo esa parte.
- **Compara.** **Compare with …** (comparar con) pone al lado otro intento o una sesión anterior de la misma persona.
- **Consulta los seis canales.** Abre **All forces and turning moments** (todas las fuerzas y momentos).
- **Míralo todo a la vez.** Activa **PRO** en la parte superior: la misma página muestra entonces todos los canales, todos los intentos y todos los valores. Para usar PRO, la ventana del navegador tiene que ser ancha.

## Encuentra una grabación

**Recordings** (grabaciones) es una lista única con todo lo que hay en este ordenador y, si has iniciado sesión, también lo que hay en Movetrics Cloud. Busca en ella o elige una persona, una prueba o un periodo. Con **Select** (seleccionar) puedes enviar, descargar o eliminar varias grabaciones de una vez.

## Envía las grabaciones a Cloud

Si has iniciado sesión, Capture te pregunta una sola vez si quieres que cada prueba se envíe automáticamente a tu espacio de trabajo al terminar: **Yes, always** (sí, siempre) u **Only when I press send** (solo cuando pulse enviar). Puedes cambiarlo más adelante en **Settings** (ajustes), en **Send every recording to Cloud** (enviar todas las grabaciones a Cloud).

Las grabaciones se guardan primero en este navegador. Aunque se cierre la pestaña o se corte la conexión, lo que ya se había grabado no se pierde. También permanecen en este navegador después de enviarlas; por eso, si compartes el ordenador, elimínalas de ahí cuando termines. La copia de Cloud se conserva.

:::caution[No todo está en Cloud]
Solo están en Cloud las grabaciones marcadas con **In Movetrics Cloud** o, en la lista, con **In Cloud**. Con cualquier otra marca, como **On this computer** (en este ordenador), **Not sent yet** (sin enviar) o **Waits for Cloud** (a la espera de Cloud), no cuentes con que haya una copia en Cloud. Además, el navegador puede borrar sus datos cuando el disco se llena. Envía esas grabaciones o guárdalas como archivos. No uses una ventana de incógnito: al cerrarla se borra todo.
:::

## Mide sin internet

Abre Capture una vez con internet y déjalo abierto un momento. Cuando en **Settings** aparezca «Capture is on this computer» (Capture está en este ordenador), ya podrás abrirlo y medir sin internet. Las grabaciones se quedan en el ordenador y se envían en cuanto vuelve la conexión, siempre que Capture esté abierto.

Si en **Settings** aparece **Install** (instalar), con esa opción instalas Capture como un programa más y lo abres como cualquier app.

## Mide con la cámara

Algunas pruebas también funcionan con la cámara del ordenador, con o sin plataformas. En ese caso, Capture muestra el movimiento, por ejemplo los ángulos articulares, cada uno con su error estimado. Elige **Turn on the camera** (activar la cámara). Las imágenes no se envían ni se conservan, salvo que actives **Film for a clip** (grabar para un clip) y la persona esté de acuerdo: en ese caso, el vídeo permanece en la ventana abierta hasta que elijas a la siguiente persona o cierres la página, y como máximo 30 minutos después del último salto. El clip que guardes es un archivo en tu ordenador. Este navegador guarda la posición de 33 puntos del cuerpo, la estatura que has introducido y lo que se ha calculado a partir de esos datos. Los datos de movimiento no se envían a Cloud, y las grabaciones hechas solo con la cámara se quedan en este navegador. Guarda como archivo lo que necesites.

## Conviene saber

- **Deja la pestaña abierta** mientras grabas. Si el ordenador entra en reposo, la grabación termina.
- **Muestras por segundo.** 1.000 es el valor adecuado para todas las pruebas de Capture. 2.000 funciona con una o dos plataformas.
- **¿Faltan lecturas por Bluetooth?** Acércate al FDT o usa el cable. Si la conexión es demasiado lenta, la próxima vez que se conecte Capture tomará menos lecturas y te avisará.
- **Otros navegadores.** Ni Safari ni ningún navegador del iPhone o el iPad pueden conectarse al FDT. En el iPhone y el iPad, usa la app Movetrics.
- **Idioma.** Capture está en inglés y alemán: **Settings** y luego **Language**.

Para mostrar las instrucciones en un móvil o un televisor: [Usar una segunda pantalla con Capture](/es/apps/cloud-second-screen/). ¿No conecta? [Problemas con Movetrics Cloud](/es/troubleshooting/cloud-problems/#medir-en-el-navegador).
