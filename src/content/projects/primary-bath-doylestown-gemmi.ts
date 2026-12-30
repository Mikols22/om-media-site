import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-bath-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-bath-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-bath-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-bath-doylestown-gemmi",
  title: "A Marble Primary Suite — Doylestown",
  description:
    "Photography of a marble primary bath and bedroom suite in Doylestown, PA, by Gemmi Construction — a black vanity, brass fixtures and a marble shower — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-10",
      source: { system: "hdphotohub", siteId: 418598 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown primary suite for John Gemmi of Gemmi Construction in November 2021. The photos show a black vanity with brass hardware, a marble walk-in shower, a sculptural chandelier and a sitting area with an orange velvet chaise.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Primary bedroom with grey panelled walls and a chandelier"),
    image("main", "02-photo-02.jpg", "Brass toilet-paper holder against white marble"),
    image("main", "03-photo-03.jpg", "Bathroom doorway with a black vanity and round mirror"),
    image("main", "04-photo-04.jpg", "Marble walk-in shower with brass fixtures"),
    image("main", "05-photo-05.jpg", "Bedroom seen through a doorway under a chandelier"),
    image("main", "06-photo-06.jpg", "Black vanity with brass pulls, a round mirror and sconces"),
    image("main", "07-photo-07.jpg", "Orange velvet chaise beneath abstract artwork"),
    image("main", "08-photo-08.jpg", "Brass door hardware detail"),
  ],
};
