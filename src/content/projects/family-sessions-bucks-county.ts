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
    "Family portrait sessions in Bucks County, PA — autumn photos with vintage trucks, tractors, golden fields and family dogs.",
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
    "OM Media photographed these family sessions in October 2025 around Bucks County.",
    "Vintage farm trucks, golden meadows, plaid outfits and bright fall foliage made for warm, timeless family portraits.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Family portrait on a vintage red tractor"),
    image("main", "02-photo-02.jpg", "Family with pumpkins by the red tractor"),
    image("main", "03-photo-03.jpg", "Kids sitting on a vintage cream pickup truck"),
    image("main", "04-photo-04.jpg", "Family posing with a vintage pickup"),
    image("main", "05-photo-05.jpg", "Family beside the cream pickup in a meadow"),
    image("s2591613", "01-photo-01.jpg", "Couple in the autumn meadow"),
    image("s2591613", "02-photo-02.jpg", "Mother and child in tall grass"),
    image("s2591613", "03-photo-03.jpg", "Family walking in the meadow"),
    image("s2591613", "04-photo-04.jpg", "Family portrait in golden grass"),
    image("s2591613", "05-photo-05.jpg", "Family on the tailgate of the pickup"),
    image("s2582713", "01-photo-01.jpg", "Family on the red tractor with pumpkins"),
    image("s2582713", "02-photo-02.jpg", "Big family portrait on the tractor"),
    image("s2582713", "03-photo-03.jpg", "Extended family with the tractor"),
    image("s2582713", "04-photo-04.jpg", "Family with dogs and the tractor"),
    image("s2582713", "05-photo-05.jpg", "Family with dogs by the pickup"),
    image("s795251", "01-photo-01.jpg", "Family in matching plaid on a bench"),
    image("s795251", "02-photo-02.jpg", "Family in plaid by a stone wall"),
    image("s795251", "03-photo-03.jpg", "Family in plaid among autumn trees"),
    image("s795251", "04-photo-04.jpg", "Father and son in plaid"),
    image("s795251", "05-photo-05.jpg", "Family in plaid on a stone step"),
    image("s787825", "01-photo-01.jpg", "Couple with their golden retrievers"),
    image("s787825", "02-photo-02.jpg", "Couple and dogs by the porch"),
    image("s787825", "03-photo-03.jpg", "Couple walking the dogs"),
    image("s787825", "04-photo-04.jpg", "Couple with two dogs at home"),
    image("s787825", "05-photo-05.jpg", "Couple portrait in autumn"),
    image("s757210", "01-photo-01.jpg", "Family on a blanket under orange leaves"),
    image("s757210", "02-photo-02.jpg", "Family with their dog in fall colour"),
    image("s757210", "03-photo-03.jpg", "Family standing under autumn trees"),
    image("s757210", "04-photo-04.jpg", "Father and sons portrait in fall"),
    image("s757210", "05-photo-05.jpg", "Couple embracing by a tree"),
    image("s574787", "01-photo-01.jpg", "Children playing in the backyard"),
    image("s574787", "02-photo-02.jpg", "Aerial view of the home and gardens"),
    image("s574787", "03-photo-03.jpg", "Aerial view of the home and drive"),
    image("s574787", "04-photo-04.jpg", "Aerial view of the pool and yard"),
    image("s574787", "05-photo-05.jpg", "Drone view of the wooded property"),
  ],
};
