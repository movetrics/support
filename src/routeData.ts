import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { StarlightRouteData } from '@astrojs/starlight/route-data';

// The sidebar builds itself from the folders, and Starlight names a subfolder's group after the folder
// itself (apps/studio/ would show as "studio"). Give such folders their proper name here:
// folder name -> sidebar label, the same in every language unless a translation is listed.
const folderLabels: Record<string, { label: string; translations?: Record<string, string> }> = {
  studio: { label: 'Movetrics Studio' },
};

type SidebarEntry = StarlightRouteData['sidebar'][number];

function relabel(entries: SidebarEntry[], lang: string): void {
  for (const entry of entries) {
    if (entry.type !== 'group') continue;
    const name = folderLabels[entry.label];
    if (name) entry.label = name.translations?.[lang] ?? name.label;
    relabel(entry.entries, lang);
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  relabel(route.sidebar, route.lang);
});
