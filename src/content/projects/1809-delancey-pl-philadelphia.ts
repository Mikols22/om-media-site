import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1809-delancey-pl-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1809-delancey-pl-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1809-delancey-pl-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmxnippom0003jv08nc5ywj5s. */
export const project: Project = {
  slug: "1809-delancey-pl-philadelphia",
  title: "1809 Delancey Pl, Philadelphia",
  description:
    "Real estate photography of 1809 Delancey Pl, a classic Rittenhouse Square townhouse in Philadelphia, listed by Tom Dilsheimer of Compass.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2026",
      date: "2026-12-15",
      source: { system: "crm", projectId: "cmxnippom0003jv08nc5ywj5s" },
    },
  ],

  address: "1809 Delancey Pl, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tom Dilsheimer",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "OM Media photographed this Delancey Place townhouse in December 2026: a bright living room around a carved wood mantel, a chandelier-lit dining room and a lacquered gold-and-black powder room.",
    "The set covers the rooms buyers ask about first — fireplaces, closets, laundry and the brick facade on one of Center City’s most admired streets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a carved wood fireplace mantel and round mirror"),
    image("main", "02-photo-02.jpg", "Dining room under a crystal chandelier with arched doorways"),
    image("main", "03-photo-03.jpg", "Lacquered black-and-gold powder room with mirrored walls"),
    image("main", "04-photo-04.jpg", "Sunlit bedroom with a fireplace and tall windows"),
    image("main", "05-photo-05.jpg", "Laundry room with stacked white washer and dryer"),
    image("main", "06-photo-06.jpg", "Walk-in closet lined with white built-in shelving"),
    image("main", "07-photo-07.jpg", "Antique fireplace with a green marble surround"),
    image("main", "08-photo-08.jpg", "Bedroom window seat beside a small chandelier"),
    image("main", "09-photo-09.jpg", "Marble fireplace detail with black iron fittings"),
    image("main", "10-photo-10.jpg", "Brick facade of 1809 Delancey Pl with a black front door"),
  ],
};
