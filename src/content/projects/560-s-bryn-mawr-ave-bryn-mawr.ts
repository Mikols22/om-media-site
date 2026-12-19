import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/560-s-bryn-mawr-ave-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/560-s-bryn-mawr-ave-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/560-s-bryn-mawr-ave-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "560-s-bryn-mawr-ave-bryn-mawr",
  title: "560 S Bryn Mawr Ave, Bryn Mawr",
  description:
    "560 S Bryn Mawr Ave in Bryn Mawr — listing photography for Melanie Stecura, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-06",
      source: { system: "hdphotohub", siteId: 1297572 },
    },
    {
      id: "s1271083",
      label: "January 2024",
      date: "2024-01-30",
      source: { system: "hdphotohub", siteId: 1271083 },
    },
  ],

  address: "560 S Bryn Mawr Ave, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Melanie Stecura's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 1"),
    image("main", "02-photo-02.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 2"),
    image("main", "03-photo-03.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 3"),
    image("main", "04-photo-04.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 4"),
    image("main", "05-photo-05.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 5"),
    image("s1271083", "01-photo-01.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 1"),
    image("s1271083", "02-photo-02.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 2"),
    image("s1271083", "03-photo-03.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 3"),
    image("s1271083", "04-photo-04.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 4"),
    image("s1271083", "05-photo-05.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 5"),
    image("s1271083", "06-photo-06.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 6"),
    image("s1271083", "07-photo-07.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 7"),
    image("s1271083", "08-photo-08.jpg", "560 S Bryn Mawr Ave, Bryn Mawr — photo 8"),
  ],
};
