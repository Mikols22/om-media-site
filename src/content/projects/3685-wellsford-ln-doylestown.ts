import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3685-wellsford-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3685-wellsford-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3685-wellsford-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3685-wellsford-ln-doylestown",
  title: "3685 Wellsford Ln, Doylestown",
  description:
    "Real estate photography of 3685 Wellsford Ln, a traditional home with a home bar, formal dining room and family room in Doylestown, PA, listed by Kurt Marhefka.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-16",
      source: { system: "hdphotohub", siteId: 294955 },
    },
  ],

  address: "3685 Wellsford Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3685 Wellsford Ln in Doylestown in June 2021.",
    "A granite kitchen sink under triple windows, a formal dining room, a built-in bar with pendant lights and a bright family room stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Black kitchen sink in a granite counter beneath tall windows"),
    image("main", "02-photo-02.jpg", "Powder room with pink patterned wallpaper and a white door"),
    image("main", "03-photo-03.jpg", "Upstairs loft with plush seating overlooking the stairs"),
    image("main", "04-photo-04.jpg", "Formal dining room with a round table, upholstered chairs and a pendant light"),
    image("main", "05-photo-05.jpg", "Staircase with dark-stained treads beside a built-in wet bar"),
    image("main", "06-photo-06.jpg", "Powder room with a white toilet and small window"),
    image("main", "07-photo-07.jpg", "Home bar with stools, a granite counter and pendant lights"),
    image("main", "08-photo-08.jpg", "Family room with a grey sectional and windows overlooking greenery"),
  ],
};
