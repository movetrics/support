---
title: "Cómo funciona el sistema, para localizar fallos"
description: "Encuentra la causa de un problema que no aparece en ningún otro artículo: la cadena del suelo al resultado, lo que siempre debe cumplirse y pruebas rápidas para acotar el fallo."
sidebar:
  order: 14
---

Esta página es para los problemas que no encajan en ningún otro artículo o que no se han resuelto con sus pasos. Explica cómo funciona el sistema para ayudar a encontrar la causa, ya la busques tú, un técnico o tu asistente de IA. Si el problema es conocido, acabarás antes en [Encuentra tu problema](/es/troubleshooting/start-here/).

Todas las comprobaciones de esta página son seguras y fáciles de deshacer. No abras nunca una plataforma de fuerza ni el FDT (Force Data Terminal), y no toques **Calibrate** (calibrar) en Studio.

## La cadena, del suelo al resultado

Cada número que ves en pantalla ha pasado por todos los eslabones de esta cadena. Si falla uno, se nota en todos los que vienen después.

| Eslabón | Qué hace | Cómo se nota un fallo |
|---|---|---|
| 1. Suelo y entorno | Sostiene la plataforma | La lectura tiembla o cambia poco a poco, también sin nadie encima |
| 2. Carga sobre la plataforma | Es todo lo que presiona la superficie | Lectura demasiado baja: parte de la carga no pasa por la plataforma, sino, por ejemplo, por el suelo, una colchoneta, una pared o la plataforma de al lado. Demasiado alta: algo más toca la plataforma |
| 3. Sensores de la plataforma | Convierten la fuerza en una señal | Falla una plataforma, y de la misma manera en cualquier software |
| 4. Cero | Fija qué es «nada encima» | El error es el mismo con cualquier carga |
| 5. Cables de plataforma | Alimentan las plataformas y llevan sus datos de una a otra | Una plataforma no aparece, su lectura se queda fija o tiene ruido, a menudo junto con las que van detrás |
| 6. FDT | Alimenta y lee todas las plataformas con un mismo reloj | Fallan todas las plataformas |
| 7. USB-C o Bluetooth | Lleva los datos a tu dispositivo | No se encuentra el FDT, hay huecos o se corta la conexión. Las fuerzas que sí llegan son correctas |
| 8. Tu dispositivo | Ejecuta el software | El mismo sistema funciona con otro dispositivo |
| 9. Ajustes | Indican dónde está cada plataforma, cuál es la izquierda y la derecha, y qué dirección es «adelante» | Las curvas son limpias, pero los lados, las direcciones o la disposición de las plataformas no son correctos |
| 10. Cálculo | Convierte las curvas en resultados | Las curvas son correctas, pero un resultado no |

Con dos preguntas sueles descartar media cadena:

- **¿Una plataforma o todas?** Si es una, mira los eslabones 1 a 5 y sus ajustes. Si son todas a la vez, mira el FDT, el primer cable, la conexión, el dispositivo o el software.
- **¿Un dispositivo o todos?** Si un segundo móvil u ordenador muestra el mismo fallo, el primero no es la causa.

## Lo que siempre debe cumplirse

Son consecuencias de la física. Si algo de esto no se cumple, ya sabes dónde mirar.

1. **Recién puesta a cero y sin nada encima, una plataforma marca más o menos cero.** Unos pocos newtons arriba o abajo son normales.
2. **Una persona de pie y quieta apoya todo su peso en las plataformas,** lo reparta como lo reparta. Un kilogramo son 9,81 N, así que 80 kg dan unos 785 N en total. Al pasar el peso de un pie al otro cambia el reparto, no el total.
3. **Si había algo en la plataforma al ponerla a cero, el error es igual a ese peso.** Sin nada encima, la plataforma marca ese peso en negativo, y con cualquier carga marca de menos esa misma cantidad.
4. **En el aire, el total es cero.** Si la curva muestra otro valor mientras la persona no toca el suelo, el cero está desviado en ese valor.
5. **Entre un momento de pie y quieto y otro, la media del total es el peso corporal,** pase lo que pase entremedias, aunque sea un salto.
6. **Con la persona de pie y quieta, las fuerzas laterales también suman más o menos cero.** En una sola plataforma puede haber algo de fuerza lateral, porque los pies empujan un poco hacia fuera. Si el total sigue siendo claramente lateral, el suelo está inclinado, o la persona o una plataforma toca algo.
7. **Una plataforma que funciona reacciona a cualquier contacto.** Una línea que mantiene exactamente el mismo valor, incluso cuando das un toque a la plataforma, no es una medición: de esa plataforma no llegan datos nuevos.
8. **Una pantalla lenta no desplaza la grabación.** El FDT pone una marca de tiempo a cada muestra. Aunque la vista en directo vaya con retraso, la grabación puede ser buena.

## ¿Falla el cero o la escala?

Si el peso no es correcto, compara una carga ligera con otra pesada: por ejemplo, una persona de peso conocido, primero sin mochila y luego con una mochila llena que hayas pesado.

- **El error es la misma cantidad las dos veces:** es el cero. Despeja las plataformas, vuelve a ponerlas a cero y mira qué las toca.
- **El error es la misma proporción, por ejemplo un 5 % las dos veces:** es la escala. Comprueba la unidad (N, kg o lb), la báscula con la que comparas y, en la app, la calibración con el peso corporal en este móvil. Si no cambia, [contacta con soporte](/es/contact/).
- **El error es distinto cada vez:** algo se mueve o toca. Revisa el suelo, los pies, las colchonetas, los cables y si la persona está realmente quieta.

## Pruebas para acotar el fallo

Cambia una sola cosa cada vez. Si no notas diferencia, déjala como estaba.

| Prueba | Qué te dice |
|---|---|
| **Da un toque** con la mano a cada plataforma y mira su línea. | La línea reacciona: esa plataforma y su cable envían datos. No reacciona: revisa los cables de plataforma y qué plataforma muestra la pantalla. |
| **La misma persona, primero en una plataforma y luego en la otra.** Se queda quieta con los dos pies en la plataforma 1 y después en la 2. | Las dos deberían marcar más o menos lo mismo. Si una da un valor claramente distinto, la causa es esa plataforma, su cero o algo que la toca. |
| **Media vuelta.** La persona se coloca sobre las dos plataformas y luego se gira para mirar al lado contrario, de modo que cada pie cambia de plataforma. | La diferencia se va con el pie: se debe a cómo se coloca la persona. Se queda en la plataforma: se debe a la plataforma o a su cero. |
| **Intercambia los cables de plataforma.** Apaga antes el FDT y enciéndelo sin nada encima de las plataformas. | El fallo cambia de sitio, afecta a más plataformas o desaparece: es un cable o un conector suelto. Sigue exactamente igual: no son los cables. |
| **Una sola plataforma.** Con el FDT apagado, conecta solo una, con el cable que funciona. Después, la otra. | Verás si el fallo viene de una plataforma o de tener las dos conectadas. El software puede avisar de que falta una plataforma; aquí es normal. |
| **Otro dispositivo,** o Bluetooth en lugar de USB-C. Cierra el software en el primer dispositivo. | El fallo desaparece: mira el primer dispositivo, su cable o sus ajustes. Sigue: mira el FDT y las plataformas. |
| **Solo con batería.** Desenchufa el adaptador de 12 V y también el cargador del portátil. | Las líneas dejan de temblar: la interferencia entra por la alimentación. Prueba otro enchufe u otro cargador. |
| **Sala en calma.** Nada encima de las plataformas, todo el mundo quieto y los ventiladores, las cintas de correr y las máquinas apagados. | Las líneas dejan de temblar: las plataformas miden la vibración del suelo. Llévalas a un sitio más rígido. |
| **En el momento justo.** Una persona mira la línea y otra, la sala, los cables y a la gente; cada vez que ocurre, comparan lo que han visto. | Lo que pasa en ese mismo momento es la causa probable: se cierra una puerta, se mueve una mesa, alguien se acerca, arranca una máquina. |
| **¿En directo o en lo guardado?** Abre la grabación y mira el mismo momento. | La curva guardada está bien: el problema era solo de la pantalla. |

Una plataforma conserva su número en cualquier punto de la cadena de cables. Aunque cambies el orden, la plataforma 1 no pasa a ser la 2.

Si antes funcionaba, vuelve a dejarlo todo como entonces: el mismo sitio, cable, dispositivo y ajustes. Si así funciona, ve cambiando las cosas de una en una hasta que vuelva el fallo.

Si solo ocurre a ciertas horas, ciertos días o con ciertas personas, pregúntate primero qué es distinto entonces: qué está en marcha, qué hay, qué se mueve o qué se hace de otra forma, también en la sala de al lado.

## Lo que se pasa por alto

**No se encuentra el FDT**

- El FDT tiene tres puertos USB-C en la parte trasera. Solo **PC / COM** sirve para conectarlo al ordenador.
- El cable carga, pero no transmite datos. Pruébalo con algo que los necesite, como copiar un archivo de un móvil.
- Un móvil cercano, en un bolsillo o en la sala de al lado, se ha conectado solo al FDT y lo tiene ocupado.
- El móvil busca otro FDT que ya conoce, y ese está apagado.
- Un ordenador de empresa bloquea los dispositivos USB o serie nuevos. Prueba con uno particular y luego consulta a tu departamento de informática.
- Entre el FDT y el ordenador hay una base de conexión o un monitor con puertos USB.

**El peso no es correcto**

- La báscula de baño falla. Muchas dan un valor erróneo sobre moqueta. Compara sobre un suelo duro, con la misma ropa y el mismo calzado.
- Un talón o la punta de un pie se apoya en parte en el suelo o en la plataforma de al lado.
- Una colchoneta cubre dos plataformas o sobresale del borde de una y soporta parte de la carga.
- La persona se agarra a algo, como una barandilla, una pared o una barra apoyada en un rack.
- Otra persona toca la plataforma, por ejemplo quien mide, con un pie en el borde.
- Alguien se subió antes de que terminara la puesta a cero.
- Dos móviles muestran pesos distintos: la calibración con el peso corporal solo vale en el móvil donde se hizo.

**Las líneas tiemblan, cambian poco a poco o se quedan fijas**

- Alguien pasa andando por un suelo de madera, o lo hace vibrar un ventilador, una cinta de correr, una lavadora o el tráfico.
- El sol, un radiador, la calefacción por suelo radiante o una ventana abierta cambian la temperatura de una plataforma.
- Una plataforma se queda en el valor que tenía cuando se soltó su cable, y ahí sigue aunque la persona ya se haya bajado.
- Falta una plataforma porque la grabación empezó a los pocos segundos de encender. Espera diez segundos y empieza de nuevo.
- Pocas veces: hay un cable de más en la última plataforma, con el otro extremo suelto. Desconéctalo con el FDT apagado.

**Izquierda y derecha, o delante y detrás, no parecen correctos**

- Se han intercambiado las plataformas o se ha girado una, y la disposición en el software sigue siendo la de antes.
- La persona mira hacia el lado contrario.

**Un resultado no coincide con el de otro dispositivo**

- Los dos dispositivos usan métodos distintos. La altura de salto calculada a partir del tiempo en el aire sale mayor si la persona aterriza con las piernas flexionadas. La que se calcula con la curva de fuerza depende de que la persona esté quieta al principio.
- El movimiento no fue el mismo: los brazos, la profundidad, el calzado o una pequeña flexión de más.

**Hay huecos o se corta la conexión**

- Al FDT le queda poca batería, el portátil ahorra energía en los puertos USB o se bloquea la pantalla del móvil.
- Se conecta un segundo dispositivo y se queda con los datos.
- Solo a ciertas horas: hay muchos dispositivos inalámbricos cerca, como las bandas de frecuencia cardiaca y los auriculares de una clase en la sala de al lado. A USB-C no le afecta.

## Para y escríbenos

Deja de usar el sistema si algo está caliente, huele, está mojado, hinchado o agrietado, o se ha caído. Desenchúfalo si puedes hacerlo sin peligro.

Contacta con soporte si dos o tres de estas pruebas no han aclarado la causa o si apuntan a una plataforma o al propio FDT. Cuéntanos qué pruebas has hecho y qué ha salido en cada una, para que nadie tenga que empezar de cero. [Prepara bien tu consulta a soporte](/es/contact/prepare-a-support-request/)

Relacionado: [Encuentra tu problema](/es/troubleshooting/start-here/) · [Puesta a cero y calibración: la diferencia](/es/hardware/tare-and-calibration/) · [Pregunta a tu propia IA sobre Movetrics](/es/start/ask-ai/)
