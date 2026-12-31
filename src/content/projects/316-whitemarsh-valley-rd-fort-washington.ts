import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/316-whitemarsh-valley-rd-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/316-whitemarsh-valley-rd-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/316-whitemarsh-valley-rd-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "316-whitemarsh-valley-rd-fort-washington",
  title: "316 Whitemarsh Valley Rd, Fort Washington",
  description:
    "Real estate photography of 316 Whitemarsh Valley Rd, a brick colonial on a park-like lot with a covered patio in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-21",
      source: { system: "hdphotohub", siteId: 372702 },
    },
  ],

  address: "316 Whitemarsh Valley Rd, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Fort Washington listing in September 2021. The photos show a classic brick colonial framed by mature trees, a covered patio over a wide lawn, a wallpapered dining room and sunny bedrooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial on a broad green lawn framed by tall mature trees"),
    image("main", "02-photo-02.jpg", "Side view of the brick home with its driveway and landscaping"),
    image("main", "03-photo-03.jpg", "Garden path winding past the house through flowering shrubs"),
    image("main", "04-photo-04.jpg", "Covered patio with a grill overlooking a wide green lawn"),
    image("main", "05-photo-05.jpg", "Dining room with patterned wallpaper, a chandelier and a china cabinet"),
    image("main", "06-photo-06.jpg", "Bedroom with a sitting chair, desk and soft carpet"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a ceiling fan, hardwood floors and a wood bed frame"),
    image("main", "08-photo-08.jpg", "Bedroom with a tufted bench, ceiling fan and bright windows"),
  ],
};
