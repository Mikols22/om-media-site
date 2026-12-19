import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/family-sessions-bucks-county";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/family-sessions-bucks-county/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/family-sessions-bucks-county.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "family-sessions-bucks-county",
  title: "Family Sessions — Bucks County",
  description:
    "Family portrait sessions around Bucks County — autumn farm minis, backyards and woodland walks, dogs included.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-25",
      source: { system: "hdphotohub", siteId: 2551430 },
    },
    {
      id: "s2591613",
      label: "October 2025",
      date: "2025-10-25",
      source: { system: "hdphotohub", siteId: 2591613 },
    },
    {
      id: "s2582713",
      label: "October 2025",
      date: "2025-10-04",
      source: { system: "hdphotohub", siteId: 2582713 },
    },
    {
      id: "s795251",
      label: "November 2022",
      date: "2022-11-13",
      source: { system: "hdphotohub", siteId: 795251 },
    },
    {
      id: "s787825",
      label: "November 2022",
      date: "2022-11-05",
      source: { system: "hdphotohub", siteId: 787825 },
    },
    {
      id: "s757210",
      label: "October 2022",
      date: "2022-10-25",
      source: { system: "hdphotohub", siteId: 757210 },
    },
    {
      id: "s574787",
      label: "May 2022",
      date: "2022-05-11",
      source: { system: "hdphotohub", siteId: 574787 },
    },
  ],

  locality: "Bucks County, PA",

  industries: ["lifestyle"],
  services: ["Lifestyle photography", "Portrait photography"],


  intro: [
    "Family sessions are mostly about getting out of the way: pick the place and the light, then let everyone be themselves. These run from the autumn tractor-and-pumpkin minis on a farm outside Doylestown to backyards and woodland trails with the family dogs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("main", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("main", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("main", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("main", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s2591613", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s2591613", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s2591613", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s2591613", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s2591613", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s2582713", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s2582713", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s2582713", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s2582713", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s2582713", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s795251", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s795251", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s795251", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s795251", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s795251", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s787825", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s787825", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s787825", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s787825", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s787825", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s757210", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s757210", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s757210", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s757210", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s757210", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
    image("s574787", "01-photo-01.jpg", "Family session, Bucks County — photo 1"),
    image("s574787", "02-photo-02.jpg", "Family session, Bucks County — photo 2"),
    image("s574787", "03-photo-03.jpg", "Family session, Bucks County — photo 3"),
    image("s574787", "04-photo-04.jpg", "Family session, Bucks County — photo 4"),
    image("s574787", "05-photo-05.jpg", "Family session, Bucks County — photo 5"),
  ],
};
