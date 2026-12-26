import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/837-green-meadow-dr-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/837-green-meadow-dr-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/837-green-meadow-dr-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "837-green-meadow-dr-furlong",
  title: "837 Green Meadow Dr, Furlong",
  description:
    "Real estate photography of 837 Green Meadow Dr, a large home with a deck, home theatre and open views in Furlong, PA, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-30",
      source: { system: "hdphotohub", siteId: 910842 },
    },
  ],

  address: "837 Green Meadow Dr, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 837 Green Meadow Dr in March 2023.",
    "The listing shows aerial views over green lawns, a deck for outdoor dining, an elegant living room with a chandelier, a home theatre with a bar and a granite kitchen island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large home with a stone-accented facade and lawn in Furlong"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and surrounding green fields"),
    image("main", "03-photo-03.jpg", "Rear deck with outdoor dining beside the house"),
    image("main", "04-photo-04.jpg", "Detail of a white fireplace mantel"),
    image("main", "05-photo-05.jpg", "Living room with a chandelier, white sofas and a staircase"),
    image("main", "06-photo-06.jpg", "Bathroom with a tiled shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Home theatre with tiered seating and a bar"),
    image("main", "08-photo-08.jpg", "Kitchen with a granite island and pendant lights"),
  ],
};
