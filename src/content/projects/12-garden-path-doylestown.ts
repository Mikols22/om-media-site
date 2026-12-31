import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-garden-path-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-garden-path-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-garden-path-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-garden-path-doylestown",
  title: "12 Garden Path, Doylestown",
  description:
    "Real estate photography of 12 Garden Path, a home with a stone fireplace, piano room and balcony overlooking open lawns in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-29",
      source: { system: "hdphotohub", siteId: 380785 },
    },
  ],

  address: "12 Garden Path, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in September 2021. Highlights include a living room with a grand piano, a family room built around a stone fireplace and a private balcony looking out over the greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a double vanity, wall sconces and a glass-enclosed shower"),
    image("main", "02-photo-02.jpg", "Dining room with a round wood table, a brass chandelier and plaid valances"),
    image("main", "03-photo-03.jpg", "Kitchen corner with a dark wood island and glass pendant lights"),
    image("main", "04-photo-04.jpg", "Living room with a grand piano, wood cabinetry and a patterned area rug"),
    image("main", "05-photo-05.jpg", "Bedroom with soft blue walls, a wicker headboard and a wooden chest"),
    image("main", "06-photo-06.jpg", "Family room with a floor-to-ceiling stone fireplace, ceiling fan and warm yellow walls"),
    image("main", "07-photo-07.jpg", "Balcony with bistro seating, a wood privacy screen and views over open lawn"),
    image("main", "08-photo-08.jpg", "Rear exterior with a tall white chimney, gabled rooflines and a raised deck"),
  ],
};
