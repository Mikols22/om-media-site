import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/0-mcneal-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/0-mcneal-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/0-mcneal-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "0-mcneal-rd-doylestown",
  title: "0 McNeal Rd, Doylestown",
  description:
    "Aerial land photography of 0 McNeal Rd, a wooded parcel with an open meadow in Doylestown, PA, listed by Doug Pearson.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-17",
      source: { system: "hdphotohub", siteId: 298036 },
    },
  ],

  address: "0 McNeal Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed the land at 0 McNeal Rd in Doylestown in June 2021.",
    "Drone views from several angles show a golden meadow clearing set within dense green woodland and rolling Bucks County countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a golden meadow clearing in dense green woodland"),
    image("main", "02-photo-02.jpg", "Aerial of the meadow surrounded by trees under a clear blue sky"),
    image("main", "03-photo-03.jpg", "Drone view across the wooded parcel toward the horizon"),
    image("main", "04-photo-04.jpg", "High aerial showing the meadow at the edge of the woods"),
    image("main", "05-photo-05.jpg", "Aerial of the long meadow clearing from the side"),
    image("main", "06-photo-06.jpg", "Close aerial over the treetops and meadow"),
    image("main", "07-photo-07.jpg", "Aerial of the clearing with rolling countryside beyond"),
    image("main", "08-photo-08.jpg", "Wide drone view over the woodland canopy to distant hills"),
  ],
};
