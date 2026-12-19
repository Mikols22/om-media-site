import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/818-w-callowhill-st-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/818-w-callowhill-st-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/818-w-callowhill-st-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "818-w-callowhill-st-perkasie",
  title: "818 W Callowhill St, Perkasie",
  description:
    "818 W Callowhill St in Perkasie — listing photography for Jason Katz, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-30",
      source: { system: "hdphotohub", siteId: 2157017 },
    },
  ],

  address: "818 W Callowhill St, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Katz's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "818 W Callowhill St, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "818 W Callowhill St, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "818 W Callowhill St, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "818 W Callowhill St, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "818 W Callowhill St, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "818 W Callowhill St, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "818 W Callowhill St, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "818 W Callowhill St, Perkasie — photo 8"),
  ],
};
