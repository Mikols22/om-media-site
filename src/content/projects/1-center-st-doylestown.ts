import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-center-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-center-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-center-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-center-st-doylestown",
  title: "1 Center St, Doylestown",
  description:
    "Real estate photography of 1 Center St in Doylestown, PA, listed by Clinton Polchan — photographed across four visits as units were refreshed and listed.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-23",
      source: { system: "hdphotohub", siteId: 2884169 },
    },
    {
      id: "s2610673",
      label: "October 2025",
      date: "2025-10-20",
      source: { system: "hdphotohub", siteId: 2610673 },
    },
    {
      id: "s2178564",
      label: "May 2025",
      date: "2025-05-03",
      source: { system: "hdphotohub", siteId: 2178564 },
    },
    {
      id: "s2056014",
      label: "March 2025",
      date: "2025-03-19",
      source: { system: "hdphotohub", siteId: 2056014 },
    },
  ],

  address: "1 Center St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1 Center St four times between March 2025 and March 2026.",
    "Each set shows freshly updated living spaces, white kitchens and the grey-shingled exterior near the heart of Doylestown.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey-shingled home at 1 Center St after rain"),
    image("main", "02-photo-02.jpg", "Open living area with new floors"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and granite"),
    image("main", "04-photo-04.jpg", "Kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bright room with white walls"),
    image("main", "06-photo-06.jpg", "Hallway and closet"),
    image("main", "07-photo-07.jpg", "Carpeted staircase"),
    image("main", "08-photo-08.jpg", "Side entry walkway"),
    image("s2610673", "01-photo-01.jpg", "Front of the home and parking area"),
    image("s2610673", "02-photo-02.jpg", "Home from the corner of the lot"),
    image("s2610673", "03-photo-03.jpg", "Empty bedroom with new floors"),
    image("s2610673", "04-photo-04.jpg", "Bright room with oak floors"),
    image("s2610673", "05-photo-05.jpg", "White kitchen with a gas range"),
    image("s2610673", "06-photo-06.jpg", "Kitchen with white cabinetry and windows"),
    image("s2610673", "07-photo-07.jpg", "Bath with a glass shower"),
    image("s2610673", "08-photo-08.jpg", "Bright bedroom with a window"),
    image("s2178564", "01-photo-01.jpg", "Grey home among evergreens"),
    image("s2178564", "02-photo-02.jpg", "Shingled home with a covered porch"),
    image("s2178564", "03-photo-03.jpg", "Porch and front entry"),
    image("s2178564", "04-photo-04.jpg", "Home across the lawn"),
    image("s2178564", "05-photo-05.jpg", "Driveway view of the house"),
    image("s2056014", "01-photo-01.jpg", "Neighbouring yellow house and street"),
    image("s2056014", "02-photo-02.jpg", "Bright living space with windows"),
    image("s2056014", "03-photo-03.jpg", "Kitchen with new stainless appliances"),
    image("s2056014", "04-photo-04.jpg", "Open doorway between rooms"),
    image("s2056014", "05-photo-05.jpg", "Kitchen with granite counters"),
    image("s2056014", "06-photo-06.jpg", "Bedroom with a ceiling light"),
    image("s2056014", "07-photo-07.jpg", "Kitchen corner with white cabinets"),
    image("s2056014", "08-photo-08.jpg", "Side of the home with a ramp"),
  ],
};
