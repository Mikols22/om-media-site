import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1760-highview-ln-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1760-highview-ln-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1760-highview-ln-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1760-highview-ln-upper-black-eddy",
  title: "1760 Highview Ln, Upper Black Eddy",
  description:
    "Real estate photography of 1760 Highview Ln, a wooded hillside home with a glass solarium and vaulted kitchen in Upper Black Eddy, PA, listed by Amy Emery.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-17",
      source: { system: "hdphotohub", siteId: 263859 },
    },
  ],

  address: "1760 Highview Ln, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1760 Highview Ln in Upper Black Eddy in May 2021.",
    "A terraced hillside garden, a vaulted kitchen with a breakfast bar, a glass-walled solarium and a screened gazebo among the trees stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hillside home above terraced stone gardens"),
    image("main", "02-photo-02.jpg", "Dining area with green chairs and wood beams"),
    image("main", "03-photo-03.jpg", "Bedroom with a four-poster bed and ceiling fan"),
    image("main", "04-photo-04.jpg", "Screened gazebo among sunlit trees"),
    image("main", "05-photo-05.jpg", "Glass solarium with plants"),
    image("main", "06-photo-06.jpg", "Entry with a light wood floor and white walls"),
    image("main", "07-photo-07.jpg", "Vaulted kitchen with a breakfast bar and stools"),
    image("main", "08-photo-08.jpg", "Glass-roofed solarium overlooking the woods"),
  ],
};
