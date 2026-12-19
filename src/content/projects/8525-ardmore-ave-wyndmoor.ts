import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8525-ardmore-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8525-ardmore-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8525-ardmore-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8525-ardmore-ave-wyndmoor",
  title: "8525 ardmore ave, Wyndmoor",
  description:
    "8525 ardmore ave in Wyndmoor — listing photography for Nina Furia, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 260991 },
    },
    {
      id: "s232680",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 232680 },
    },
    {
      id: "s206477",
      label: "February 2021",
      date: "2021-02-11",
      source: { system: "hdphotohub", siteId: 206477 },
    },
  ],

  address: "8525 ardmore ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nina Furia's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8525 ardmore ave, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "8525 ardmore ave, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "8525 ardmore ave, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "8525 ardmore ave, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "8525 ardmore ave, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "8525 ardmore ave, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "8525 ardmore ave, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "8525 ardmore ave, Wyndmoor — photo 8"),
    image("s232680", "01-photo-01.jpg", "8525 ardmore ave, Wyndmoor — photo 1"),
    image("s232680", "02-photo-02.jpg", "8525 ardmore ave, Wyndmoor — photo 2"),
    image("s232680", "03-photo-03.jpg", "8525 ardmore ave, Wyndmoor — photo 3"),
    image("s232680", "04-photo-04.jpg", "8525 ardmore ave, Wyndmoor — photo 4"),
    image("s232680", "05-photo-05.jpg", "8525 ardmore ave, Wyndmoor — photo 5"),
    image("s232680", "06-photo-06.jpg", "8525 ardmore ave, Wyndmoor — photo 6"),
    image("s232680", "07-photo-07.jpg", "8525 ardmore ave, Wyndmoor — photo 7"),
    image("s232680", "08-photo-08.jpg", "8525 ardmore ave, Wyndmoor — photo 8"),
    image("s206477", "01-photo-01.jpg", "8525 ardmore ave, Wyndmoor — photo 1"),
    image("s206477", "02-photo-02.jpg", "8525 ardmore ave, Wyndmoor — photo 2"),
    image("s206477", "03-photo-03.jpg", "8525 ardmore ave, Wyndmoor — photo 3"),
    image("s206477", "04-photo-04.jpg", "8525 ardmore ave, Wyndmoor — photo 4"),
    image("s206477", "05-photo-05.jpg", "8525 ardmore ave, Wyndmoor — photo 5"),
    image("s206477", "06-photo-06.jpg", "8525 ardmore ave, Wyndmoor — photo 6"),
    image("s206477", "07-photo-07.jpg", "8525 ardmore ave, Wyndmoor — photo 7"),
    image("s206477", "08-photo-08.jpg", "8525 ardmore ave, Wyndmoor — photo 8"),
  ],
};
