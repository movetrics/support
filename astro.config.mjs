// Movetrics support site: Astro + Starlight, the same stack and identity as developers.movetrics.com.
// Served at support.movetrics.com from Cloudflare Pages (project movetrics-support, builds every push to main).
// Every article is one Markdown file under src/content/docs/<section>/; the sidebar builds itself from the folders,
// ordered by `sidebar.order` in each file, so a weekly update is "add or edit a file", never "edit this config".
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://support.movetrics.com',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Movetrics Support',
      // English stays at the root (no /en/ in links); German lives under /de/, Spanish under /es/, one file per English file in src/content/docs/de/ and es/.
      // A page without a translated file falls back to the English one.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        de: { label: 'Deutsch', lang: 'de' },
        es: { label: 'Español', lang: 'es' },
      },
      description: 'Help for Movetrics force plates, the FDT, the apps and Movetrics Cloud: set up, measure, fix and get in touch.',
      logo: { light: './src/assets/lockup-primary.svg', dark: './src/assets/lockup-inverse.svg', alt: 'Movetrics', replacesTitle: true },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'link', attrs: { rel: 'preload', href: '/fonts/IBMPlexSans-wdth-wght.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
        { tag: 'link', attrs: { rel: 'preload', href: '/fonts/Manrope-wght.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#1A2A4C' } },
      ],
      social: [
        { icon: 'email', label: 'Email support', href: 'mailto:support@movetrics.com' },
      ],
      customCss: ['./src/styles/movetrics.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      lastUpdated: false,
      editLink: undefined,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      // Proper names for subfolder groups in the sidebar (apps/studio/ -> "Movetrics Studio"): see src/routeData.ts.
      routeMiddleware: './src/routeData.ts',
      sidebar: [
        { label: 'Start here', translations: { de: 'Erste Schritte', es: 'Primeros pasos' }, items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Force plates and FDT', translations: { de: 'Kraftmessplatten und FDT', es: 'Plataformas de fuerza y FDT' }, items: [{ autogenerate: { directory: 'hardware' } }] },
        { label: 'Apps and Cloud', translations: { de: 'Apps und Cloud', es: 'Apps y Cloud' }, items: [{ autogenerate: { directory: 'apps' } }] },
        { label: 'Measurements', translations: { de: 'Messungen', es: 'Mediciones' }, items: [{ autogenerate: { directory: 'measure' } }] },
        { label: 'Results, reports and data', translations: { de: 'Ergebnisse, Berichte und Daten', es: 'Resultados, informes y datos' }, items: [{ autogenerate: { directory: 'results' } }] },
        { label: 'Troubleshooting', translations: { de: 'Fehlerbehebung', es: 'Solución de problemas' }, items: [{ autogenerate: { directory: 'troubleshooting' } }] },
        { label: 'Guarantee, TRU Check and service', translations: { de: 'Garantie, TRU Check und Service', es: 'Garantía, TRU Check y servicio técnico' }, items: [{ autogenerate: { directory: 'service' } }] },
        { label: 'Orders, licences and plans', translations: { de: 'Bestellung, Lizenzen und Tarife', es: 'Pedidos, licencias y planes' }, items: [{ autogenerate: { directory: 'buying' } }] },
        { label: 'Contact', translations: { de: 'Kontakt', es: 'Contacto' }, items: [{ autogenerate: { directory: 'contact' } }] },
        { label: 'For developers', translations: { de: 'Für Entwickler', es: 'Para desarrolladores' }, link: 'https://developers.movetrics.com/', attrs: { target: '_self' } },
      ],
    }),
  ],
});
