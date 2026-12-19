import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/307-hamlet-drive-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/307-hamlet-drive-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/307-hamlet-drive-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "307-hamlet-drive-chalfont",
  title: "307 Hamlet Drive, Chalfont",
  description:
    "307 Hamlet Drive in Chalfont — listing photography for Caryn Black, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-31",
      source: { system: "hdphotohub", siteId: 522841 },
    },
  ],

  address: "307 Hamlet Drive, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "307 Hamlet Drive, Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "307 Hamlet Drive, Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "307 Hamlet Drive, Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "307 Hamlet Drive, Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "307 Hamlet Drive, Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "307 Hamlet Drive, Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "307 Hamlet Drive, Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "307 Hamlet Drive, Chalfont — photo 8"),
  ],
};
