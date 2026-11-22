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
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Force plates and FDT', items: [{ autogenerate: { directory: 'hardware' } }] },
        { label: 'Apps and Cloud', items: [{ autogenerate: { directory: 'apps' } }] },
        { label: 'Measurements', items: [{ autogenerate: { directory: 'measure' } }] },
        { label: 'Results, reports and data', items: [{ autogenerate: { directory: 'results' } }] },
        { label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
        { label: 'Guarantee, TRU Check and service', items: [{ autogenerate: { directory: 'service' } }] },
        { label: 'Orders, licences and plans', items: [{ autogenerate: { directory: 'buying' } }] },
        { label: 'Contact', items: [{ autogenerate: { directory: 'contact' } }] },
        { label: 'For developers', link: 'https://developers.movetrics.com/', attrs: { target: '_self' } },
      ],
    }),
  ],
});
