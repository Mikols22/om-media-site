import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/113-pondview-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/113-pondview-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/113-pondview-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "113-pondview-dr-washington-crossing",
  title: "113 Pondview Dr, Washington Crossing",
  description:
    "Real estate photography of 113 Pondview Dr, a home with a garden pond, entertaining deck and wooded grounds in Washington Crossing, PA, listed by Linda Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-18",
      source: { system: "hdphotohub", siteId: 363805 },
    },
  ],

  address: "113 Pondview Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing listing in September 2021. Aerial views show the home among rolling lawns and trees, with a large deck for outdoor dining, a stone-edged garden pond and bright bedrooms inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among mature trees and rolling lawns"),
    image("main", "02-photo-02.jpg", "Aerial view over the surrounding green neighbourhood and open grounds"),
    image("main", "03-photo-03.jpg", "Back yard with a white fence, lawn and tall trees"),
    image("main", "04-photo-04.jpg", "Large deck with a dining set and red umbrella overlooking the lawn"),
    image("main", "05-photo-05.jpg", "Sculptural orb chandelier against a white ceiling"),
    image("main", "06-photo-06.jpg", "Garden pond edged with natural stone and greenery"),
    image("main", "07-photo-07.jpg", "Children's bedroom with a bunk bed, blue walls and ceiling fan"),
    image("main", "08-photo-08.jpg", "Laundry room with a stainless washer and dryer"),
  ],
};
