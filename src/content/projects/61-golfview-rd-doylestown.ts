import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/61-golfview-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/61-golfview-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/61-golfview-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "61-golfview-rd-doylestown",
  title: "61 Golfview Rd, Doylestown",
  description:
    "Real estate photography of 61 Golfview Rd, a home with an in-ground pool, lush gardens and a wraparound deck in Doylestown, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-01",
      source: { system: "hdphotohub", siteId: 492094 },
    },
  ],

  address: "61 Golfview Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 61 Golfview Rd in August 2022.",
    "Highlights include a backyard pool, a twilight view of the lit gardens, a home gym, stone garden steps and a wide wooden deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "In-ground pool with a green umbrella and lounge seating"),
    image("main", "02-photo-02.jpg", "Twilight view of the home and lit gardens with fireworks overhead"),
    image("main", "03-photo-03.jpg", "Home gym with a treadmill and exercise bike"),
    image("main", "04-photo-04.jpg", "Stone steps through flowering garden beds"),
    image("main", "05-photo-05.jpg", "Tiled shower with a glass door and wood cabinetry"),
    image("main", "06-photo-06.jpg", "Wooden deck leading to the grey-shingled home"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink and an ornate iron mirror"),
  ],
};
