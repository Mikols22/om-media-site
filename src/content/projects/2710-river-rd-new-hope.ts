import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2710-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2710-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2710-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2710-river-rd-new-hope",
  title: "2710 River Rd, New Hope",
  description:
    "Real estate photography of 2710 River Rd, a glass-walled modern home on the Delaware River in New Hope, PA, listed by Caryn Black — twilight, aerial and snow-covered river views.",
  type: "Real Estate",

  shoots: [
    {
      id: "crm-2026-05",
      label: "May 2026",
      date: "2026-05-07",
      source: { system: "crm", projectId: "cmnxec6yb0001kv04ws45vwt9" },
    },
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-09",
      source: { system: "hdphotohub", siteId: 2781325 },
    },
  ],

  address: "2710 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this riverfront modern home twice in 2026: in February snow and again in May with twilight and drone coverage.",
    "Walls of glass, a cantilevered living wing and the Delaware River just beyond make this one of the most striking homes on River Road.",
  ],

  images: [
    image("crm-2026-05", "01-photo-01.jpg", "Modern riverfront home glowing at twilight"),
    image("crm-2026-05", "02-photo-02.jpg", "Sunset over the Delaware River behind the trees"),
    image("crm-2026-05", "03-photo-03.jpg", "Glass hallway with reclaimed wood and river views"),
    image("crm-2026-05", "04-photo-04.jpg", "Walnut kitchen with a black stone backsplash"),
    image("crm-2026-05", "05-photo-05.jpg", "Bath with a walnut vanity and glass"),
    image("crm-2026-05", "06-photo-06.jpg", "Glass-walled stair overlooking the river"),
    image("crm-2026-05", "07-photo-07.jpg", "Cantilevered modern home above a circular drive"),
    image("crm-2026-05", "08-photo-08.jpg", "Pool and garden behind the home"),
    image("crm-2026-05", "09-photo-09.jpg", "Modern home lit at dusk among the trees"),
    image("crm-2026-05", "10-photo-10.jpg", "Living room with a cognac leather sofa and media wall"),
    image("main", "01-photo-01.jpg", "Home across the snowy river at dusk"),
    image("main", "02-photo-02.jpg", "Lit windows reflected in the winter river"),
    image("main", "03-photo-03.jpg", "Aerial view of the frozen Delaware River"),
    image("main", "04-photo-04.jpg", "Home glowing among bare winter trees"),
    image("main", "05-photo-05.jpg", "Snowy riverbank at sunset"),
    image("main", "06-photo-06.jpg", "Riverfront home lit above the snow"),
    image("main", "07-photo-07.jpg", "Glass living wing glowing in the snow"),
    image("main", "08-photo-08.jpg", "Modern home at twilight in winter"),
  ],
};
