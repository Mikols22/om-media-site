import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1343-fording-brook-rd-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1343-fording-brook-rd-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1343-fording-brook-rd-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1343-fording-brook-rd-lower-gwynedd-township",
  title: "1343 Fording Brook Rd, Lower Gwynedd Township",
  description:
    "A stone manor in Lower Gwynedd — a panelled library, a kitchen with a stone fireplace, and a lower level with a bar, wine room and theatre.",
  type: "Real Estate",

  shoots: [
    {
      id: "crm-2026-08",
      label: "August 2026",
      date: "2026-08-26",
      source: { system: "crm", projectId: "cmt8q61ly000fl504np0loo73" },
    },
    {
      id: "main",
      date: "2022-10-26",
      source: { system: "hdphotohub", siteId: 752642 },
    },
  ],

  address: "1343 Fording Brook Rd, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big stone house, shot at dusk and then room by room. The main floor has a mahogany library, a breakfast room in blue and a kitchen built around a stone fireplace; the lower level adds a bar, a barrel-vaulted wine room and a home theatre.",
  ],

  images: [
    image("crm-2026-08", "01-photo-01.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 1"),
    image("crm-2026-08", "02-photo-02.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 2"),
    image("crm-2026-08", "03-photo-03.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 3"),
    image("crm-2026-08", "04-photo-04.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 4"),
    image("crm-2026-08", "05-photo-05.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 5"),
    image("crm-2026-08", "06-photo-06.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 6"),
    image("crm-2026-08", "07-photo-07.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 7"),
    image("crm-2026-08", "08-photo-08.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 8"),
    image("crm-2026-08", "09-photo-09.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 9"),
    image("crm-2026-08", "10-photo-10.jpg", "1343 Fording Brook Rd, Lower Gwynedd Township — photo 10"),
    image("main", "01-dusk.jpg", "The stone manor at dusk"),
    image("main", "02-breakfast.jpg", "The breakfast room in blue"),
    image("main", "03-stair.jpg", "The curving stair"),
    image("main", "04-library.jpg", "The panelled library"),
    image("main", "05-kitchen.jpg", "The kitchen and its stone fireplace"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-bar.jpg", "The lower-level bar"),
    image("main", "09-wine-room.jpg", "The wine tasting room"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
