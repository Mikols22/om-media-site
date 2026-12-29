import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-creek-rd-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-creek-rd-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-creek-rd-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-creek-rd-chalfont",
  title: "50 Creek Rd, Chalfont",
  description:
    "Real estate photography of 50 Creek Rd, a classic ranch-style home on wide, open acreage with a wood kitchen and sunny bedrooms in Chalfont, PA, listed by Clinton Polchan. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-28",
      source: { system: "hdphotohub", siteId: 548540 },
    },
  ],

  address: "50 Creek Rd, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 50 Creek Rd in April 2022.",
    "The photos show a long front lawn, a living room with a pink velvet sofa, a cherry-wood kitchen and an aerial view of the rolling grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch-style home with a long porch across a broad green lawn"),
    image("main", "02-photo-02.jpg", "Living room with a pink velvet sofa, ceiling fan and large windows"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, white counters and stainless range"),
    image("main", "04-photo-04.jpg", "Laundry area beside a half bath with patterned tile"),
    image("main", "05-photo-05.jpg", "Bathroom vanity with a large mirror"),
    image("main", "06-photo-06.jpg", "Bedroom with floral bedding and wood dresser"),
    image("main", "07-photo-07.jpg", "Open lawn and trees stretching behind the property"),
    image("main", "08-photo-08.jpg", "Aerial view over the green lawns and pine trees"),
  ],
};
