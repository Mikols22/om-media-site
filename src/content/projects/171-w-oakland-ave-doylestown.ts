import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/171-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/171-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/171-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "171-w-oakland-ave-doylestown",
  title: "171 W Oakland Ave, Doylestown",
  description:
    "171 W Oakland Ave in Doylestown — listing photography for Clinton Polchan, December 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-11",
      source: { system: "hdphotohub", siteId: 2700945 },
    },
    {
      id: "s815446",
      label: "December 2022",
      date: "2022-12-27",
      source: { system: "hdphotohub", siteId: 815446 },
    },
  ],

  address: "171 W Oakland Ave, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in December 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "171 W Oakland Ave, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "171 W Oakland Ave, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "171 W Oakland Ave, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "171 W Oakland Ave, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "171 W Oakland Ave, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "171 W Oakland Ave, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "171 W Oakland Ave, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "171 W Oakland Ave, Doylestown — photo 8"),
    image("s815446", "01-photo-01.jpg", "171 W Oakland Ave, Doylestown — photo 1"),
    image("s815446", "02-photo-02.jpg", "171 W Oakland Ave, Doylestown — photo 2"),
    image("s815446", "03-photo-03.jpg", "171 W Oakland Ave, Doylestown — photo 3"),
    image("s815446", "04-photo-04.jpg", "171 W Oakland Ave, Doylestown — photo 4"),
    image("s815446", "05-photo-05.jpg", "171 W Oakland Ave, Doylestown — photo 5"),
    image("s815446", "06-photo-06.jpg", "171 W Oakland Ave, Doylestown — photo 6"),
    image("s815446", "07-photo-07.jpg", "171 W Oakland Ave, Doylestown — photo 7"),
    image("s815446", "08-photo-08.jpg", "171 W Oakland Ave, Doylestown — photo 8"),
  ],
};
