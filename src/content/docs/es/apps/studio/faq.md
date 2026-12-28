---
title: "Preguntas y respuestas sobre Studio"
description: "Respuestas claras a las preguntas más frecuentes sobre Movetrics Studio, desde la ventana que tapa la pantalla hasta el Subject que cambia solo."
sidebar:
  order: 2
  label: Preguntas y respuestas
---

Usa la búsqueda del navegador (Ctrl+F) o el buscador de la parte superior. Cada respuesta enlaza con el artículo completo.

## Al abrir Studio

### ¿Por qué Studio se abre en Measure con una grabación libre?
Studio siempre arranca así. Unos segundos después de la pantalla de inicio, abre un **Free Recording** (grabación libre) en **Measure** y pone a cero (tara) las plataformas de fuerza. No pongas nada encima de ellas mientras se abre Studio. Para hacer una prueba guiada, pulsa **Abort** (interrumpir) y elige la prueba en **Home**.

### ¿Por qué está en gris la pestaña Measure?
**Measure** solo está activa durante un examen. Empieza uno con una de las tarjetas de **Home**.

### ¿Qué es la ventana de letra grande que me tapa la pantalla?
Es **Subject Display**: muestra en grande las instrucciones y las plataformas para la persona que hace la prueba. Ponla en una segunda pantalla frente a ella o minimízala. [La ventana Subject Display](/es/apps/studio/subject-display/)

### ¿Qué tarjeta corresponde a cada prueba?

[![Las ocho tarjetas de examen de Home, numeradas del 1 al 8 en dos filas de cuatro.](/img/studio/home-exam-tiles.webp)](/img/studio/home-exam-tiles.webp)

| Tarjeta | Prueba | Nombre en la cabecera |
|---|---|---|
| 1 | Salto con contramovimiento | **CMJ** |
| 2 | Drop jump | **Drop Jump** |
| 3 | Squat jump | **Squat Jump** |
| 4 | Marcha | **Gait** |
| 5 | Levantarse de la silla (sit to stand) | **Sit-to-Stand** |
| 6 | Equilibrio | **Balance** |
| 7 | Grabación libre | **Free Recording** |
| 8 | Sin función | Al pulsarla no pasa nada. |

### He pulsado una tarjeta y no ha pasado nada.
Púlsala otra vez. Si estaba activa otra ventana, por ejemplo Subject Display, la primera pulsación solo trae al frente la ventana de Studio.

### Studio muestra «Movetrics Studio è già in esecuzione!»
Studio ya está abierto y Windows ha intentado abrirlo por segunda vez. El mensaje sale en italiano sea cual sea tu idioma. Pulsa **OK** y después el botón de Movetrics Studio en la barra de tareas de Windows para recuperar la ventana abierta. [Studio dice que ya está abierto](/es/troubleshooting/studio-already-running/)

### ¿Qué es el «controller» de los mensajes de Studio?
Es el FDT (Force Data Terminal). Mensajes como «Controller not connected» (controlador no conectado) significan que Studio no puede comunicarse con el FDT. [No se detecta el FDT](/es/troubleshooting/fdt-not-detected/)

### Studio se ha cerrado sin preguntarme.
**Exit** (salir) y la × de la esquina superior derecha de la ventana cierran Studio al instante. Los exámenes guardados se conservan. Pulsa **Save Notes** (guardar notas) en **View** antes de cerrar Studio.

## Proyectos y Subjects

### ¿Por qué mi nuevo Subject no aparece en la lista de Home?
Home muestra solo los Subjects vinculados al proyecto seleccionado, y un Subject nuevo no se vincula solo. En **Database** (base de datos), abre el gestor de Subjects, selecciona el Subject, pulsa **Link to current project** (vincular al proyecto actual) y guarda el proyecto cuando Studio te lo pregunte. [Crea y vincula un Subject](/es/apps/studio/project-and-subject/#crea-un-subject)

### ¿Por qué ha cambiado solo el Subject de Home?
Al seleccionar un examen en **View**, su Subject pasa a ser el activo, tanto en la cabecera como en **Home**. También ocurre cuando abres **View** con el botón **View** de Exam recorder. Antes de la siguiente prueba, abre **Home** y vuelve a seleccionar el Subject correcto.

### ¿Por qué Studio selecciona otro Subject al reiniciarse?
Al abrirse Studio, **Home** muestra el primer proyecto de la lista y el Subject guardado con ese proyecto (**Database** › **Project Details** › **Subject**). Selecciona el proyecto y el Subject que necesites antes de la primera prueba.

### ¿Cómo introduzco una fecha de nacimiento?
Pulsa la flecha que hay a la derecha de **Birth Date** (fecha de nacimiento) para abrir el calendario. Pulsa el año y escríbelo, pulsa el mes y elígelo en la lista y, por último, pulsa el día. Si escribes directamente en el campo de la fecha, no cambia. [Crea un Subject](/es/apps/studio/project-and-subject/#crea-un-subject)

### ¿Qué significan los iconos de cadena de las listas?
La cadena señala los Subjects o la configuración que están vinculados al proyecto actual.

### ¿Por qué está en gris Show Exams?
El Subject seleccionado todavía no tiene exámenes.

### Se ha guardado un examen con el Subject equivocado. ¿Puedo moverlo?
Studio no tiene ninguna función para pasar un examen a otro Subject. Consérvalo, explica la confusión en sus notas en **View**, pulsa **Save Notes** y [contacta con soporte](/es/contact/).

## Al medir

### ¿Por qué no puedo pulsar Record?
En las pruebas guiadas (CMJ, drop jump, squat jump, marcha, levantarse de la silla y equilibrio), Studio controla la grabación y por eso **Record** (grabar) está siempre en gris. Solo pulsas tú **Record** y **Stop** en un **Free Recording**. [Los pasos guiados de cada prueba](/es/apps/studio/measurement-wizard/)

### La grabación de la marcha ha empezado antes de que la persona se moviera.
En **Gait**, la grabación empieza en cuanto termina la puesta a cero, y la pantalla muestra «Step 2/3 — Walk!» (paso 2/3: ¡camina!). Pide a la persona que cruce las plataformas caminando cuando aparezca ese aviso.

### ¿Qué hace Abort?
Antes de que empiece la grabación, **Abort** cancela la prueba y vuelve a **Home** sin guardar nada. Durante una grabación, **Abort** la termina y guarda el examen; la barra de estado muestra «Recording complete — exam saved» (grabación terminada, examen guardado). Studio no pide confirmación en ninguno de los dos casos.

### ¿Por qué el reloj marca un tiempo si aún no he grabado nada?
El reloj conserva la duración de la última grabación hasta que empieza la siguiente.

### ¿Qué significa «(Comb)» detrás del nombre de una gráfica?
Es la abreviatura de **Combined**: las plataformas juntas. Elige **Platform 1** o **Platform 2** encima de las gráficas para ver una sola plataforma.

### ¿Por qué hay un hueco en la línea que se mueve?
Antes de grabar, las gráficas muestran de forma continua los últimos 10 segundos en directo. El hueco es el punto donde se está dibujando el valor más reciente.

## Al revisar y exportar

### Una plataforma sin nada encima muestra picos grandes en View.
La escala de las gráficas se ajusta a los datos. Sin nada encima de las plataformas, se reduce a unos pocos newtons y el ruido eléctrico normal parece grande. Fíjate en los valores del eje.

### Studio pregunta «You have unsaved changes on this exam.»
Has cambiado las notas o el nombre de quien ha medido y después has seleccionado otro examen, así que hay cambios sin guardar. Elige **Save** para guardarlos, **Discard** para descartarlos o **Cancel** para seguir en el examen. Si pulsas **Save Notes** después de escribir, la pregunta no aparece.

### ¿Cómo exporto varios exámenes a la vez?
Mantén pulsada la tecla Ctrl, selecciona con el ratón cada examen de la lista y pulsa **CSV** o **C3D**. [Exportar, importar y eliminar exámenes](/es/apps/studio/export-import-delete/)

### ¿Qué archivos crea una exportación?
La exportación en CSV crea dos o tres archivos: uno terminado en `-channels.csv` con los valores medidos, otro terminado en `-details.csv` con los datos del examen y, en las versiones más recientes de Studio, otro terminado en `-configuration.csv` con la disposición de las plataformas. La exportación en C3D crea un archivo `.c3d`. [Exportar, importar y eliminar exámenes](/es/apps/studio/export-import-delete/)

### ¿Por qué está en gris Generate report?
Hay más de un examen seleccionado. Selecciona solo uno.

### Generate report falla con «SSL handshake failed: The certificate has expired».
El servicio de informes tiene un problema por nuestra parte. Tu examen está a salvo. No repitas la medición: [contacta con soporte](/es/contact/) e inténtalo de nuevo más tarde. [El informe no se genera o no se abre](/es/troubleshooting/report-does-not-generate/)

## Ajustes

### He cambiado un ajuste y no ha pasado nada.
Los cambios de **Preferences** se aplican al reiniciar. Pulsa **Exit**, deja las plataformas sin nada encima y vuelve a abrir Studio.

### ¿Cómo cambio el idioma de Studio?
**Preferences** › **Language** › elige English, Deutsch, Español de España, Français o Italiano › reinicia Studio. [Preferences, ajuste por ajuste](/es/apps/studio/preferences/)

### ¿Para qué sirve el botón Calibrate?
En Studio, la calibración la hace Movetrics, antes de la entrega y en cada TRU Check. Si abres **Platform Calibration** (calibración de plataformas) por error, ciérrala con su × sin pulsar nada más. [Elegir y comprobar la configuración de plataformas](/es/apps/studio/plate-configuration/#calibrate-es-para-el-servicio-técnico-de-movetrics)

Relacionado: [Empieza aquí con Movetrics Studio](/es/apps/studio/start-here/) · [Encuentra tu problema](/es/troubleshooting/start-here/)
