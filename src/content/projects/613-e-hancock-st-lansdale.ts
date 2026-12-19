import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/613-e-hancock-st-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/613-e-hancock-st-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/613-e-hancock-st-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "613-e-hancock-st-lansdale",
  title: "613 E Hancock St, Lansdale",
  description:
    "613 E Hancock St in Lansdale — listing photography for Katy Keyes, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-26",
      source: { system: "hdphotohub", siteId: 550184 },
    },
  ],

  address: "613 E Hancock St, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "613 E Hancock St, Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "613 E Hancock St, Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "613 E Hancock St, Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "613 E Hancock St, Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "613 E Hancock St, Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "613 E Hancock St, Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "613 E Hancock St, Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "613 E Hancock St, Lansdale — photo 8"),
  ],
};
