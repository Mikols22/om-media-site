import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8501-flourtown-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8501-flourtown-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8501-flourtown-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8501-flourtown-ave-wyndmoor",
  title: "8501 Flourtown Ave, Wyndmoor",
  description:
    "8501 Flourtown Ave in Wyndmoor — listing photography for Team Whetzel, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773943 },
    },
    {
      id: "s1654493",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1654493 },
    },
    {
      id: "s250251",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 250251 },
    },
  ],

  address: "8501 Flourtown Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8501 Flourtown Ave, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "8501 Flourtown Ave, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "8501 Flourtown Ave, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "8501 Flourtown Ave, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "8501 Flourtown Ave, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "8501 Flourtown Ave, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "8501 Flourtown Ave, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "8501 Flourtown Ave, Wyndmoor — photo 8"),
    image("s1654493", "01-photo-01.jpg", "8501 Flourtown Ave, Wyndmoor — photo 1"),
    image("s1654493", "02-photo-02.jpg", "8501 Flourtown Ave, Wyndmoor — photo 2"),
    image("s1654493", "03-photo-03.jpg", "8501 Flourtown Ave, Wyndmoor — photo 3"),
    image("s1654493", "04-photo-04.jpg", "8501 Flourtown Ave, Wyndmoor — photo 4"),
    image("s1654493", "05-photo-05.jpg", "8501 Flourtown Ave, Wyndmoor — photo 5"),
    image("s1654493", "06-photo-06.jpg", "8501 Flourtown Ave, Wyndmoor — photo 6"),
    image("s1654493", "07-photo-07.jpg", "8501 Flourtown Ave, Wyndmoor — photo 7"),
    image("s1654493", "08-photo-08.jpg", "8501 Flourtown Ave, Wyndmoor — photo 8"),
    image("s250251", "01-photo-01.jpg", "8501 Flourtown Ave, Wyndmoor — photo 1"),
    image("s250251", "02-photo-02.jpg", "8501 Flourtown Ave, Wyndmoor — photo 2"),
    image("s250251", "03-photo-03.jpg", "8501 Flourtown Ave, Wyndmoor — photo 3"),
    image("s250251", "04-photo-04.jpg", "8501 Flourtown Ave, Wyndmoor — photo 4"),
    image("s250251", "05-photo-05.jpg", "8501 Flourtown Ave, Wyndmoor — photo 5"),
    image("s250251", "06-photo-06.jpg", "8501 Flourtown Ave, Wyndmoor — photo 6"),
    image("s250251", "07-photo-07.jpg", "8501 Flourtown Ave, Wyndmoor — photo 7"),
    image("s250251", "08-photo-08.jpg", "8501 Flourtown Ave, Wyndmoor — photo 8"),
  ],
};
