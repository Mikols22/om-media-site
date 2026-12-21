import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/510-auburn-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/510-auburn-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/510-auburn-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "510-auburn-ave-wyndmoor",
  title: "510 Auburn Ave, Wyndmoor",
  description:
    "Real estate photography of 510 Auburn Ave, a shingle-style home with bright living spaces, a game room and landscaped grounds in Wyndmoor, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-22",
      source: { system: "hdphotohub", siteId: 2142114 },
    },
  ],

  address: "510 Auburn Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 510 Auburn Ave in Wyndmoor in April 2025.",
    "The photos show the shingle-style home and gravel courtyard, a sunlit family room with plantation shutters, a game room with a billiards table, a patterned bath, a home office and a broad striped lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shingle-style home with dormers and a gravel courtyard"),
    image("main", "02-photo-02.jpg", "Sunlit living room with white sofas and hardwood floors"),
    image("main", "03-photo-03.jpg", "Family room with a white sectional and plantation shutters"),
    image("main", "04-photo-04.jpg", "Game room with a billiards table and pendant lights"),
    image("main", "05-photo-05.jpg", "Bathroom with an orange patterned shower curtain and white vanity"),
    image("main", "06-photo-06.jpg", "Home office with dark grey walls and a desk"),
    image("main", "07-photo-07.jpg", "Striped green lawn bordered by evergreens"),
    image("main", "08-photo-08.jpg", "Rear of the home with a porch above a landscaped lawn"),
  ],
};
