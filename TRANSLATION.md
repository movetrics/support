# German translation guide

English pages: `src/content/docs/<section>/<file>.md(x)`.
Write each German page to `src/content/docs/de/<section>/<same file name>` (same folder structure, same file name, so the URL is /de/<section>/<slug>/).

Readers: coaches, physiotherapists, clinicians, researchers, gym owners in Germany, Austria, Switzerland. Not developers.

## How to translate

- Natural, plain, professional German, as a native German technical writer would write a help centre. Formal "Sie". Short sentences. Steps stay numbered lists. Sentence-case style titles (German capitalisation rules for nouns, of course).
- Translate meaning, not word by word. Keep every fact, number, step and warning; add nothing, drop nothing.
- Frontmatter: keep every key and value structure; translate only `title`, `description`, and any `label` / `hero` text. Keep `sidebar.order` and all other values. Keep the quotes around title and description.
- Starlight asides keep their syntax: `:::tip[Warum leer?]` ... `:::` (translate the bracket title), `:::caution`, `:::note`.
- MDX (index.mdx): keep imports and components exactly; translate only the text and the props that are visible text (title=, description=, etc.). Internal hrefs get the /de/ prefix too.

## Links

- Internal links to pages: add `/de` in front: `](/hardware/bluetooth/)` becomes `](/de/hardware/bluetooth/)`. Same for `href="/..."` in MDX.
- Do NOT change image paths (`/img/...`), and never prefix `/img/`, `/fonts/`, `/favicon`.
- Translate link texts to the German page titles where they name a page.
- External links stay as they are, except: `https://movetrics.com/terms/` -> `https://movetrics.com/terms/#de`, `https://movetrics.com/guarantee/` -> `https://movetrics.com/guarantee/#de` (the German text there is binding). `mailto:` stays.
- Images: keep the file path, translate the alt text.

## Fixed terms (use exactly)

| English | German |
|---|---|
| phone | Smartphone |
| force plate / plate | Kraftmessplatte (first mention on a page), then Platte. Never "Board". |
| FDT (Force Data Terminal) | FDT (Force Data Terminal) at first mention, then FDT. "das FDT". |
| zero / tare (verb) | nullen; noun: Nullabgleich (Tara) at first mention, then Nullabgleich |
| calibration | Kalibrierung |
| Movetrics app | Movetrics-App |
| working day | Arbeitstag (not Werktag) |
| Movetrics Studio, Movetrics Cloud, Movetrics Play, Movetrics Gait, TRU Check, F1-3D, F1-3D S | unchanged (product names) |
| guarantee (our Movetrics guarantee) | Garantie (it is the Movetrics TRU Check guarantee) |
| statutory warranty | gesetzliche Gewährleistung |
| Terms of Sale and Delivery | Verkaufs- und Lieferbedingungen |
| recording | Aufnahme |
| test (guided test) | Test |
| examination (Studio) | Untersuchung |
| Subject (Studio) | Proband (keep **Subject** where it is the on-screen label) |
| support | Support |
| power switch | Ein/Aus-Schalter |
| reset button | Reset-Taste |
| sleep | Ruhezustand |
| centre of pressure (CoP) | Druckmittelpunkt (CoP) |
| Fz, Fx, Fy, Mx, My, Mz | unchanged |
| serial number | Seriennummer |
| wear parts | Verschleißteile |
| data processing agreement | Auftragsverarbeitungsvertrag (AVV) |
| controller (data protection) | Verantwortlicher |
| beta | Beta |

Intended-use sentence, wherever the English has it, use exactly:
"Movetrics-Systeme messen Kräfte und Momente, berechnen Kennwerte und zeigen sie an, für Sport, Forschung, Lehre sowie fachlich angeleitetes Training und Rehabilitation. Sie sind keine Medizinprodukte. Sie diagnostizieren, behandeln, überwachen oder prognostizieren keine Krankheiten oder Zustände, und ihre Ergebnisse ersetzen nicht das fachliche Urteil."

## On-screen labels

- **Movetrics-App (Android)**: the app has German labels. Look each bold English label up in
  movetrics/android app/src/main/res/values/strings.xml (find the `name`) and use the string with the same `name` in values-de/strings.xml.
  Known: Home = Startseite, Lab = Labor, Use USB-C = USB-C verwenden, Use Bluetooth = Bluetooth verwenden, Zero plates = Platten nullen, Zero now = Jetzt nullen, Share recording = Aufnahme teilen, Data as CSV = Daten als CSV, Chart as image (PNG) = Diagramm als Bild (PNG), Everything as ZIP = Alles als ZIP, Share as CSV = Als CSV teilen, Delete with all data = Mit allen Daten löschen, Team = Team.
  If a label is not in the files, keep the English label in bold.
- **Movetrics Studio** and **Movetrics Cloud** labels (View, Database, Account, Members, Invite, Move to trash, Trash, Put back, Delete now…, Download, Delete your account, …) are English on screen: keep them in English, in bold, exactly as written.
- **Capture** (the measuring page of Cloud) has German labels: take them from movetrics/cloud `apps/web/lib/capture/*words.ts` (each text stands there as English, German). In German running text the page is called Capture.
- Phone/OS texts in quotes ("Pair with Movetrics-BLE?", "Forget this device", "Nearby devices") : write the German OS wording if you are sure of it (iOS/Android German: "Dieses Gerät ignorieren", "Geräte in der Nähe", "Koppeln"), else keep the English in quotes.

## Numbers and units

German format: 8.000 N, 0,02 m, 1,25 mV/N, ±10 V, 30 Minuten, 8:00 bis 18:00 Uhr. Space before units as in the English. Keep currency as EUR.

## Content rules (they override everything)

- Not a medical device: never add diagnosis/therapy/"normal values" language; keep the cautious wording.
- No competitor names, no dates, no "coming soon", "multiple" plates (mehrere Platten), never a maximum count.
- Support languages: Deutsch, Englisch, Italienisch, Arabisch.

