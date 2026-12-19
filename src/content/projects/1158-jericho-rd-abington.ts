import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1158-jericho-rd-abington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1158-jericho-rd-abington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1158-jericho-rd-abington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1158-jericho-rd-abington",
  title: "1158 Jericho Rd, Abington",
  description:
    "1158 Jericho Rd in Abington — listing photography for Kathy Dirksen, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-09",
      source: { system: "hdphotohub", siteId: 745885 },
    },
  ],

  address: "1158 Jericho Rd, Abington, PA",
  locality: "Abington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathy Dirksen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kathy Dirksen's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1158 Jericho Rd, Abington — photo 1"),
    image("main", "02-photo-02.jpg", "1158 Jericho Rd, Abington — photo 2"),
    image("main", "03-photo-03.jpg", "1158 Jericho Rd, Abington — photo 3"),
    image("main", "04-photo-04.jpg", "1158 Jericho Rd, Abington — photo 4"),
    image("main", "05-photo-05.jpg", "1158 Jericho Rd, Abington — photo 5"),
    image("main", "06-photo-06.jpg", "1158 Jericho Rd, Abington — photo 6"),
    image("main", "07-photo-07.jpg", "1158 Jericho Rd, Abington — photo 7"),
    image("main", "08-photo-08.jpg", "1158 Jericho Rd, Abington — photo 8"),
  ],
};
