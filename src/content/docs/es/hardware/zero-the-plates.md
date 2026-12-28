---
title: "Poner a cero las plataformas"
description: "Cuándo y cómo poner a cero las plataformas, y por qué influye en todos los resultados."
sidebar:
  order: 12
---

Con la puesta a cero (tara) les dices a las plataformas de fuerza «esto es nada»: todo lo que muestran después se mide a partir de ese punto. Hacerla bien es el hábito más importante para obtener datos limpios.

## Cuándo poner a cero

- **Al encender el FDT (Force Data Terminal).** El propio FDT pone a cero las plataformas, así que **enciéndelo sin nada encima de ellas**.
- **Antes de cada prueba.** La temperatura, un cable que se mueve o un golpe a una plataforma desplazan un poco el cero con el tiempo; por eso cada prueba empieza con un cero nuevo. No pongas nada encima de las plataformas hasta que el software indique que ha terminado.
- **Después de mover una plataforma**, cambiar un cable o poner algo sobre una plataforma y volver a quitarlo.

## Cómo poner a cero

1. Comprueba que nadie ni nada toque ninguna plataforma: ni pies, ni manos, ni bolsas, ni cables apoyados encima, ni una caja apoyada en el borde.
2. Inicia la puesta a cero.
   - **Movetrics Studio:** es el primer paso de cada examen.
   - **App Movetrics:** se hace de forma automática antes de que empiecen a llegar los datos. Para repetirla, abre **Lab**, elige **Zero plates** (poner a cero las plataformas) y después **Zero now** (poner a cero ahora).
   - **Movetrics Cloud:** sigue los pasos en pantalla antes de grabar.
3. No muevas nada hasta que el software confirme que ha terminado.
4. Comprueba el resultado: todavía sin nada encima de las plataformas, todas las fuerzas marcan aproximadamente cero.

<div class="mt-shots not-content">
<figure><a href="/img/app/zero-plates_en.webp"><img src="/img/app/zero-plates_en.webp" alt="El cuadro de diálogo Zero the plates en Lab, con Cancel y Zero now." width="618" height="1338" loading="lazy" /></a><figcaption>App Movetrics (Android): Lab, Zero plates y después Zero now</figcaption></figure>
</div>

## Poner a cero no es calibrar

La puesta a cero fija el punto de partida; la calibración fija la escala, es decir, cuántos newtons corresponden a la señal de un sensor. Poner a cero es cosa tuya y lleva unos segundos. Nosotros calibramos antes de la entrega y en cada [TRU Check](/es/service/tru-check/), y tú puedes [calibrar con tu peso corporal](/es/service/calibration/#calibra-con-tu-peso-corporal) en la app. [Puesta a cero y calibración: la diferencia](/es/hardware/tare-and-calibration/)

¿No termina? Consulta [La puesta a cero (tara) no termina](/es/troubleshooting/tare-does-not-finish/).
