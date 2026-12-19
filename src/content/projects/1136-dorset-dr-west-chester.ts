import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1136-dorset-dr-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1136-dorset-dr-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1136-dorset-dr-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1136-dorset-dr-west-chester",
  title: "1136 Dorset Dr, West Chester",
  description:
    "1136 Dorset Dr in West Chester — listing photography for Cary Simons, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-29",
      source: { system: "hdphotohub", siteId: 2156640 },
    },
    {
      id: "s2149977",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2149977 },
    },
    {
      id: "s1450896",
      label: "May 2024",
      date: "2024-05-01",
      source: { system: "hdphotohub", siteId: 1450896 },
    },
  ],

  address: "1136 Dorset Dr, West Chester, PA",
  locality: "West Chester, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1136 Dorset Dr, West Chester — photo 1"),
    image("main", "02-photo-02.jpg", "1136 Dorset Dr, West Chester — photo 2"),
    image("main", "03-photo-03.jpg", "1136 Dorset Dr, West Chester — photo 3"),
    image("main", "04-photo-04.jpg", "1136 Dorset Dr, West Chester — photo 4"),
    image("main", "05-photo-05.jpg", "1136 Dorset Dr, West Chester — photo 5"),
    image("main", "06-photo-06.jpg", "1136 Dorset Dr, West Chester — photo 6"),
    image("main", "07-photo-07.jpg", "1136 Dorset Dr, West Chester — photo 7"),
    image("main", "08-photo-08.jpg", "1136 Dorset Dr, West Chester — photo 8"),
    image("s2149977", "01-photo-01.jpg", "1136 Dorset Dr, West Chester — photo 1"),
    image("s2149977", "02-photo-02.jpg", "1136 Dorset Dr, West Chester — photo 2"),
    image("s2149977", "03-photo-03.jpg", "1136 Dorset Dr, West Chester — photo 3"),
    image("s2149977", "04-photo-04.jpg", "1136 Dorset Dr, West Chester — photo 4"),
    image("s2149977", "05-photo-05.jpg", "1136 Dorset Dr, West Chester — photo 5"),
    image("s2149977", "06-photo-06.jpg", "1136 Dorset Dr, West Chester — photo 6"),
    image("s2149977", "07-photo-07.jpg", "1136 Dorset Dr, West Chester — photo 7"),
    image("s2149977", "08-photo-08.jpg", "1136 Dorset Dr, West Chester — photo 8"),
    image("s1450896", "01-photo-01.jpg", "1136 Dorset Dr, West Chester — photo 1"),
    image("s1450896", "02-photo-02.jpg", "1136 Dorset Dr, West Chester — photo 2"),
    image("s1450896", "03-photo-03.jpg", "1136 Dorset Dr, West Chester — photo 3"),
    image("s1450896", "04-photo-04.jpg", "1136 Dorset Dr, West Chester — photo 4"),
    image("s1450896", "05-photo-05.jpg", "1136 Dorset Dr, West Chester — photo 5"),
    image("s1450896", "06-photo-06.jpg", "1136 Dorset Dr, West Chester — photo 6"),
    image("s1450896", "07-photo-07.jpg", "1136 Dorset Dr, West Chester — photo 7"),
    image("s1450896", "08-photo-08.jpg", "1136 Dorset Dr, West Chester — photo 8"),
  ],
};
