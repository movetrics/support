# Spanish guide (español de España)

English pages: `src/content/docs/<section>/<file>.md(x)`. Spanish pages: `src/content/docs/es/<section>/<same file name>`, so the address is
`/es/<section>/<slug>/`. The terms here agree with the Spanish pages of movetrics.com and the Spanish print set. Capture and Cloud reuse them when
they get Spanish.

Readers: sports scientists, university staff, coaches, physiotherapists and clinicians in Spain. Many read this with a plate at their feet and a
problem to solve. They are not developers.

## Write it, do not translate it

- Read a whole paragraph, then write what a Spanish technical writer would have written for the same reader. Change the sentence structure, join or
  split sentences, and drop English habits. Read the finished page once more without the English beside it: anything that sounds translated gets rewritten.
- **Every fact stays:** every number, step, condition, warning and link. Add nothing, drop nothing.
- Spanish from Spain, **tú** throughout, imperative for steps: "Conecta", "Pon", "Comprueba". Never "usted", never "vosotros", never Latin American
  forms (ordenador, móvil, vídeo, pulsar, fichero only where files are meant technically; prefer "archivo").
- Avoid: "por favor"; "su/sus" for the reader; passive "es realizado"; gerunds that name a result ("mostrando"); "asegúrate de que" in every step
  (use "comprueba que" or say it directly); English capital letters in titles; "clic en" (use "elige" or "pulsa"); "y/o"; "el mismo" as a pronoun;
  "aplicación" for our app (it is "la app"); long dashes.
- Titles and headings in sentence case. Questions open with ¿. Quotation marks: «…» in running text. In frontmatter keep the outer `"…"`.
- Neutral about people: "la persona", "quien mide", "deportistas", "el equipo". No "/a", no "@".

## Keep as it is

- Frontmatter: same keys; translate only `title`, `description` and visible `label` / `hero` texts. Keep `sidebar.order`.
- Asides `:::tip[...]`, tables, lists, HTML and MDX components stay; translate the visible text. In MDX, imports need one more `../` than the English
  file. Slugs and headings inside code stay.
- Links to our pages get `/es` in front: `](/hardware/bluetooth/)` becomes `](/es/hardware/bluetooth/)`, also in `href="/..."`.
  Use the page titles below as link text where the English names the page.
- Pictures: diagrams `/img/diagrams/name.svg` become `/img/diagrams/name.es.svg`; everything else keeps the **English** file. Translate the alt text and captions.
- External links: `https://movetrics.com/<page>/` stays as it is, except these, which have a Spanish page:
  `/connect-emg-motion-capture/` becomes `/es/conectar-emg-captura-movimiento/`. Terms, guarantee and developer links stay.
- Terms and guarantee exist in English and German only and the German version prevails: where the English says so, say it plainly.

## Names on the screen

The app, Cloud and Capture have no Spanish. Studio can be set to Spanish, but we have no confirmed list of its Spanish names yet, and it starts in English.
**Buttons and menus stay in English, in bold, exactly as written**, because that is what the reader
sees. When the word does not explain itself to someone without English, add the meaning once, at its first use on the page, in brackets:
"elige **Zero plates** (poner a cero)". Not for obvious ones (Home, Report, Play, Bluetooth, PRO), not where the sentence already says what it does, and never twice. On-screen messages stay in English in «…»
with the meaning after them. Where a page lists the languages of a product, keep the fact: "en inglés y alemán".
Phone and computer menus (iOS, Android, Windows, macOS): use the Spanish names if you are sure of them, else keep the English.

## Terms (use exactly)

| English | Spanish |
|---|---|
| force plate / plate | plataforma de fuerza (first mention on a page), then plataforma. Never "placa". |
| FDT (Force Data Terminal) | el FDT; "FDT (Force Data Terminal)" at first mention. Never "caja". |
| zero, tare (verb / noun) | poner a cero / la puesta a cero; first mention where the English says tare: puesta a cero (tara) |
| calibration, calibrate | calibración, calibrar |
| check (of the calibration) | revisión |
| recording / to record | grabación / grabar |
| measurement, measure | medición, medir |
| examination (Studio) | examen |
| Subject (Studio) | **Subject** as the on-screen label; in running text "la persona" |
| test / guided test | prueba / prueba guiada |
| trial, try; "did not count" | intento; "no es válido" |
| empty plates, plates empty | sin nada encima (de las plataformas); not "vacías" |
| push (phase of a jump) | fase de propulsión. "Impulso" only for force × time. |
| visit (of a person) | sesión |
| timing delay (analog, filter) | retardo |
| voltage | tensión |
| to stream, streaming | transmitir, transmisión |
| squat | sentadilla |
| input resistance | resistencia de entrada |
| private window | ventana de incógnito |
| sample; samples per second; sampling rate | muestra; muestras por segundo; frecuencia de muestreo |
| reading | lectura |
| live view | vista en directo; "en directo", not "en vivo" |
| countermovement jump (CMJ) | salto con contramovimiento (CMJ) |
| squat jump (SJ) / drop jump (DJ) | squat jump (SJ) / drop jump (DJ), masculine: "el squat jump" |
| sit to stand | levantarse de la silla (sit to stand at first mention) |
| balance, quiet standing | equilibrio, de pie y quieto |
| gait | marcha |
| free recording | grabación libre |
| dip (of a jump) | flexión; "sin flexionar antes" for "no dip first" |
| take-off / flight / landing | despegue / vuelo / aterrizaje |
| jump height | altura de salto |
| body weight (N, kg) | peso corporal |
| centre of pressure (CoP) | centro de presiones (CoP) |
| force / moment, turning moment | fuerza / momento |
| Fx Fy Fz Mx My Mz | unchanged |
| metric, value | métrica, valor |
| left / right plate | plataforma izquierda / derecha |
| side by side / one behind the other / staggered | una al lado de la otra / una detrás de otra / escalonadas |
| plate cable; shielded network cable | cable de plataforma; cable de red apantallado |
| plate port, jack, connector | puerto de plataformas, toma jack, conector |
| power switch / reset button | interruptor / botón de reset |
| Status light | luz **Status** |
| battery, to charge, power adapter | batería, cargar, adaptador de corriente |
| sleep (FDT, computer) | reposo; "entra en reposo" |
| pair, pairing | emparejar, emparejamiento |
| phone / tablet / computer | móvil / tablet / ordenador |
| browser | navegador |
| sign in / account / workspace | iniciar sesión / cuenta / espacio de trabajo |
| upload / download / share | subir / descargar / compartir |
| report | informe |
| raw data | datos brutos |
| trigger | señal de disparo (trigger) at first mention, then trigger |
| sync / synchronise | sincronización / sincronizar |
| analog output | salida analógica |
| full scale | fondo de escala |
| pin assignment | asignación de pines |
| level shifter | adaptador de nivel |
| low-pass filter / zero-lag filter | filtro paso bajo / filtro sin desfase |
| time stamp / clock | marca de tiempo / reloj |
| motion capture | captura de movimiento |
| offset | desfase (time), offset (signal) |
| overload, load limit | sobrecarga, límite de carga |
| floor / levelling | suelo / nivelación |
| serial number / order number | número de serie / número de pedido |
| firmware, software | firmware, software |
| guarantee (Movetrics Guarantee) | garantía (Garantía Movetrics) |
| statutory warranty | garantía legal |
| Measurement Guarantee | Garantía de medición |
| Terms of Sale and Delivery | condiciones de venta y entrega |
| spare parts / wear parts | repuestos / piezas de desgaste |
| quote / order / invoice | presupuesto / pedido / factura |
| licence / plan | licencia / plan |
| data processing agreement (DPA) | contrato de encargado del tratamiento (DPA) |
| controller (data protection) | responsable del tratamiento |
| personal data / consent | datos personales / consentimiento |
| working day | día laborable |
| support | soporte |
| practitioner | profesional |
| the person who runs the test | quien mide (never "quien hace la prueba": that is the person measured) |
| tile (Studio) | tarjeta |
| status bar / toolbar | barra de estado / barra de herramientas |
| box (drop jump) | cajón |
| cue | consigna |
| sway | balanceo |
| cases (padded, for plates) | maletas |
| "Related:" (end of a page) | Relacionado: |
| "Good to know" | Conviene saber |
| spotter | persona de apoyo |
| Movetrics Studio, Cloud, Capture, Play, Gait, Analyzer, Lift, TRU Check, F1-3D, F1-3D S | unchanged, no article where Spanish allows it: "en Movetrics Studio", "la F1-3D", "el TRU Check" |
| the Movetrics app | la app Movetrics |
| Capture, Studio, Cloud as subject | masculine: "Capture está abierto" |

Support languages: **inglés, alemán, italiano y árabe**. We do not promise support in Spanish.

Intended-use sentence, wherever the English has it, exactly:
"Los sistemas Movetrics miden fuerzas y momentos, calculan métricas y las muestran, para el deporte, la investigación, la docencia y el entrenamiento y la rehabilitación guiados por un profesional. No son productos sanitarios. No diagnostican, tratan, vigilan ni predicen ninguna enfermedad o afección, y sus resultados no sustituyen el criterio profesional."

## Numbers

2.000 muestras, 8.000 N, 0,02 m, 1,25 mV/N, ±10 V, 35 × 60 cm, 30 minutos, de 8:00 a 18:00 (hora de Alemania), 100 %. Prices: 890 €.
File names, code and version numbers stay as they are.

## Content rules (they win over everything)

Not a medical device: no diagnosis, treatment, injury risk or "normal value" language; keep every cautious sentence as cautious as it is.
No competitor names, no dates, no "próximamente", "varias plataformas" and never a maximum number.

## Page titles

| Page | Title (sidebar label in brackets) |
|---|---|
| index | ¿En qué te ayudamos? |
| start/what-is-in-the-box | Qué incluye la caja |
| start/set-up | Todo listo en 15 minutos |
| start/which-app | ¿Qué app necesito? |
| start/first-measurement | Tu primera medición |
| start/daily-checklist | Lista de comprobación diaria |
| start/safety | Uso seguro |
| start/glossary | Glosario |
| start/faq | Todas las preguntas en una página (Todas las preguntas) |
| start/ask-ai | Pregunta a tu propia IA sobre Movetrics |
| hardware/fdt | FDT (Force Data Terminal) |
| hardware/f1-3d | Plataforma de fuerza F1-3D |
| hardware/f1-3d-s | Plataforma de fuerza F1-3D S |
| hardware/connect-plates-and-fdt | Conectar las plataformas y el FDT |
| hardware/bluetooth | Conectar por Bluetooth |
| hardware/usb | Conectar por USB-C |
| hardware/zero-the-plates | Poner a cero las plataformas |
| hardware/tare-and-calibration | Puesta a cero y calibración: la diferencia |
| hardware/floor-and-levelling | Suelo y nivelación |
| hardware/position-and-orient-the-plates | Colocar y orientar las plataformas |
| hardware/multiple-plates | Más de dos plataformas |
| hardware/start-up-and-shut-down | Encender y apagar |
| hardware/battery-and-charging | Batería y carga |
| hardware/load-limits | Límites de carga |
| hardware/care-cleaning-storage-transport | Cuidado, limpieza, almacenamiento y transporte |
| hardware/serial-numbers | Dónde está el número de serie |
| hardware/sync-and-analog-outputs | Sincronización y salidas analógicas |
| hardware/movetrics-gait | Montar Movetrics Gait |
| apps/movetrics-app | La app Movetrics |
| apps/cloud | Movetrics Cloud |
| apps/cloud-sign-in | Iniciar sesión en Movetrics Cloud |
| apps/cloud-live-capture | Medir en el navegador con Capture |
| apps/cloud-second-screen | Usar una segunda pantalla con Capture |
| apps/cloud-check-a-jump | Revisar y corregir un salto en Cloud |
| apps/cloud-import-files | Importar archivos |
| apps/cloud-team-and-people | Equipo, espacio de trabajo y personas |
| apps/cloud-ai-and-mcp | Explicaciones con IA y tu propia IA |
| apps/analyzer | Abrir una grabación en el Analyzer gratuito |
| apps/lift | Lift |
| apps/play | Movetrics Play |
| apps/studio/start-here | Empieza aquí con Movetrics Studio |
| apps/studio/install | Instalar Movetrics Studio |
| apps/studio/first-measurement | Tu primera medición en Studio |
| apps/studio/screen-tour | Movetrics Studio, la guía completa |
| apps/studio/project-and-subject | Crear o elegir un proyecto y un Subject |
| apps/studio/plate-configuration | Elegir y comprobar la configuración de plataformas |
| apps/studio/measurement-wizard | Los pasos guiados de cada prueba |
| apps/studio/live-and-recording-views | La pantalla Measure |
| apps/studio/subject-display | La ventana Subject Display |
| apps/studio/review-and-annotate | Revisar un examen en View |
| apps/studio/3d-view | Leer la vista 3D |
| apps/studio/export-import-delete | Exportar, importar y eliminar exámenes |
| apps/studio/preferences | Preferences, ajuste por ajuste |
| apps/studio/user-roles | Quién hace qué en Studio |
| apps/studio/find-installed-versions | Ver las versiones instaladas |
| apps/studio/faq | Preguntas y respuestas sobre Studio (Preguntas y respuestas) |
| measure/before-every-measurement | Antes de cada medición |
| measure/guided-tests-in-the-app | Pruebas guiadas en la app Movetrics |
| measure/countermovement-jump | Salto con contramovimiento (CMJ) |
| measure/squat-jump | Squat jump |
| measure/drop-jump | Drop jump |
| measure/sit-to-stand | Levantarse de la silla (sit to stand) |
| measure/balance | Equilibrio (de pie y quieto) |
| measure/gait | Marcha (caminar sobre las plataformas) |
| measure/free-recording | Grabación libre |
| measure/video | Grabar vídeo junto a la curva de fuerza |
| results/what-results-can-and-cannot-tell-you | Qué dicen y qué no dicen los resultados de Movetrics |
| results/decide-whether-a-trial-is-usable | Decidir si un intento es válido |
| results/jump-height-lower-than-before | ¿Por qué mi altura de salto es menor que antes? |
| results/generate-and-save-a-report | Generar y guardar un informe |
| results/report-layout | Entender el informe |
| results/ai-text-review | Revisa el texto de la IA antes de compartirlo |
| results/export-pdf-safely | Compartir informes y archivos con seguridad |
| results/export-your-data | Exportar tus datos |
| results/combine-with-camera-c3d | Añadir las plataformas al C3D de un sistema de cámaras |
| results/privacy-and-where-data-is-stored | Privacidad y dónde se guardan tus datos |
| results/delete-your-data | Eliminar tus datos |
| troubleshooting/start-here | Encuentra tu problema |
| troubleshooting/how-the-system-works | Cómo funciona el sistema, para localizar fallos |
| troubleshooting/fdt-not-detected | No se detecta el FDT |
| troubleshooting/fdt-does-not-switch-on-or-charge | El FDT no se enciende o no carga |
| troubleshooting/bluetooth-does-not-connect | Bluetooth no conecta |
| troubleshooting/controller-disconnected | Studio muestra «Controller Disconnected» |
| troubleshooting/studio-already-running | Studio dice que ya está abierto |
| troubleshooting/displayed-weight-looks-wrong | El peso no parece correcto |
| troubleshooting/empty-plates-show-force | Las plataformas marcan fuerza sin nada encima |
| troubleshooting/tare-does-not-finish | La puesta a cero (tara) no termina |
| troubleshooting/gaps-in-the-data | Huecos o saltos en los datos |
| troubleshooting/measurement-wizard-does-not-advance | Una prueba guiada no pasa al siguiente paso |
| troubleshooting/result-looks-implausible | Un resultado no parece correcto |
| troubleshooting/report-does-not-generate | El informe no se genera o no se abre |
| troubleshooting/3d-view-slow-or-blank | La vista 3D va lenta o está en blanco |
| troubleshooting/app-closes-or-freezes | La app se cierra o se bloquea |
| troubleshooting/cloud-problems | Problemas con Movetrics Cloud |
| service/guarantee | La Garantía Movetrics |
| service/tru-check | El TRU Check |
| service/calibration | Calibración |
| service/software-and-firmware-updates | Actualizaciones de software y firmware |
| service/repairs-and-returns | Reparaciones y devoluciones |
| service/spare-and-wear-parts | Repuestos y piezas de desgaste |
| service/downloads | Fichas de producto y descargas |
| service/end-of-life | Fin de vida útil y reciclaje |
| buying/how-to-order | Cómo hacer un pedido |
| buying/prices-and-distributors | Precios y distribuidores |
| buying/measurement-guarantee | La Garantía de medición |
| buying/setup-and-training | Puesta en marcha y formación |
| buying/software-licence-and-updates | Licencia de software y actualizaciones |
| buying/cloud-plans | Planes de Movetrics Cloud |
| contact/index | Contactar con soporte (Contactar con soporte) |
| contact/prepare-a-support-request | Prepara bien tu consulta a soporte |

## Headings that other pages link to

Use these headings word for word, and these anchors in links.

| English anchor | Spanish heading | Link |
|---|---|---|
| start/ask-ai #claude-one-click | Claude: un clic | `#claude-un-clic` |
| start/ask-ai #no-connection-copy-this-question | Sin conexión: copia esta pregunta | `#sin-conexión-copia-esta-pregunta` |
| hardware/care-cleaning-storage-transport #transport | Transporte | `#transporte` |
| hardware/bluetooth #several-phones-or-tablets | Varios móviles o tablets | `#varios-móviles-o-tablets` |
| apps/cloud-sign-in #access | Acceso | `#acceso` |
| apps/cloud-live-capture #connect-the-plates | Conecta las plataformas | `#conecta-las-plataformas` |
| apps/cloud-import-files #from-movetrics-studio | Desde Movetrics Studio | `#desde-movetrics-studio` |
| apps/cloud-check-a-jump #update-older-results | Actualiza resultados anteriores | `#actualiza-resultados-anteriores` |
| apps/studio/start-here #the-window-at-a-glance | La ventana de un vistazo | `#la-ventana-de-un-vistazo` |
| apps/studio/project-and-subject #create-a-subject | Crea un Subject | `#crea-un-subject` |
| apps/studio/faq #why-did-the-subject-on-home-change-by-itself | ¿Por qué ha cambiado solo el Subject de Home? | `#por-qué-ha-cambiado-solo-el-subject-de-home` |
| apps/studio/faq #which-tile-is-which-test | ¿Qué tarjeta corresponde a cada prueba? | `#qué-tarjeta-corresponde-a-cada-prueba` |
| apps/studio/faq #projects-and-subjects | Proyectos y Subjects | `#proyectos-y-subjects` |
| apps/studio/export-import-delete #delete-an-examination | Elimina un examen | `#elimina-un-examen` |
| apps/studio/export-import-delete #export-as-csv | Exporta en CSV | `#exporta-en-csv` |
| apps/studio/measurement-wizard #the-exam-type-in-view | El tipo de examen en View | `#el-tipo-de-examen-en-view` |
| apps/studio/measurement-wizard #when-the-test-ends | Cuando termina la prueba | `#cuando-termina-la-prueba` |
| apps/studio/measurement-wizard #the-three-buttons-that-end-a-test | Los tres botones que terminan una prueba | `#los-tres-botones-que-terminan-una-prueba` |
| apps/studio/review-and-annotate #the-toolbar-next-to-the-list | La barra de herramientas junto a la lista | `#la-barra-de-herramientas-junto-a-la-lista` |
| apps/studio/plate-configuration #calibrate-is-for-movetrics-service | Calibrate es para el servicio técnico de Movetrics | `#calibrate-es-para-el-servicio-técnico-de-movetrics` |
| results/export-your-data #units-and-axes | Unidades y ejes | `#unidades-y-ejes` |
| results/combine-with-camera-c3d #if-cloud-refuses-the-take | Si Cloud rechaza la toma | `#si-cloud-rechaza-la-toma` |
| service/calibration #calibrate-with-your-body-weight | Calibra con tu peso corporal | `#calibra-con-tu-peso-corporal` |
| service/software-and-firmware-updates #which-version-do-i-have | ¿Qué versión tengo? | `#qué-versión-tengo` |
| troubleshooting/fdt-not-detected #what-studio-shows-without-an-fdt | Qué muestra Studio sin un FDT | `#qué-muestra-studio-sin-un-fdt` |
| troubleshooting/cloud-problems #measuring-in-the-browser | Medir en el navegador | `#medir-en-el-navegador` |

## Model passages

- "Push each plug in until it clicks. Lay the cables where nobody walks." → "Empuja cada conector hasta oír el clic y lleva los cables por donde no pase nadie."
- "Set the FDT's power switch to on with nobody and nothing on the plates." → "Enciende el FDT sin nadie y sin nada encima de las plataformas."
- "If a try did not count, Capture says why." → "Si un intento no es válido, Capture te dice por qué."
- "It is the steadiest connection, and it charges the FDT." → "Es la conexión más estable y, además, carga el FDT."
- "If the number follows, it is your FDT." → "Si el valor en pantalla cambia al presionar, es tu FDT." (Say what the reader sees; no literal pictures.)
- "Do not use a private window: it forgets everything." → "No uses una ventana de incógnito: al cerrarla se borra todo."
