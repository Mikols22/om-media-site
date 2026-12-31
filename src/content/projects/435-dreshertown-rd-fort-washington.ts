import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/435-dreshertown-rd-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/435-dreshertown-rd-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/435-dreshertown-rd-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "435-dreshertown-rd-fort-washington",
  title: "435 Dreshertown Rd, Fort Washington",
  description:
    "Real estate photography of 435 Dreshertown Rd, a stone home with a sunroom overlooking a golf course and a billiards room in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-24",
      source: { system: "hdphotohub", siteId: 316906 },
    },
  ],

  address: "435 Dreshertown Rd, Fort Washington, PA",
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
    "OM Media photographed this Fort Washington listing in July 2021. The photos show golf course views, a sunroom with a wall of windows, a bedroom under a large arched window and a lower level with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over a golf course and green landscape"),
    image("main", "02-photo-02.jpg", "Sunroom with a wall of windows overlooking the greens"),
    image("main", "03-photo-03.jpg", "Bathroom with wood cabinetry and a glass shower"),
    image("main", "04-photo-04.jpg", "Bedroom with a large arched window and patterned quilt"),
    image("main", "05-photo-05.jpg", "Billiards room with a red pool table and tile floor"),
    image("main", "06-photo-06.jpg", "Tiled shower with a rainfall showerhead"),
    image("main", "07-photo-07.jpg", "Stone home with a red front door and gardens"),
    image("main", "08-photo-08.jpg", "Home and garage set among tall trees"),
  ],
};
