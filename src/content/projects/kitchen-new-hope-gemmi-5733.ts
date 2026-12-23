import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-new-hope-gemmi-5733";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-new-hope-gemmi-5733/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-new-hope-gemmi-5733.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-new-hope-gemmi-5733",
  title: "A Blue-and-White Kitchen — New Hope",
  description:
    "Interior photography of a renovated New Hope, PA kitchen by Gemmi Construction, with blue cabinetry, a white island and a professional range wall, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-27",
      source: { system: "hdphotohub", siteId: 1388816 },
    },
    {
      id: "s1206843",
      label: "December 2023",
      date: "2023-12-11",
      source: { system: "hdphotohub", siteId: 1206843 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Gemmi Construction kitchen in December 2023 and March 2024.",
    "The photos show blue built-in cabinetry, a white island with stools, a stainless range and double ovens, a bar with glass-front storage and the space before the renovation dressed for the holidays.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with blue built-ins and a white island"),
    image("main", "02-photo-02.jpg", "Blue cabinetry wall with open shelves"),
    image("main", "03-photo-03.jpg", "Blue cabinets beside a white island and stools"),
    image("main", "04-photo-04.jpg", "Stainless range beneath white cabinetry"),
    image("main", "05-photo-05.jpg", "Island with stools and white cabinetry"),
    image("main", "06-photo-06.jpg", "Professional range and double wall ovens"),
    image("main", "07-photo-07.jpg", "Bar with glass-front cabinets and wine storage"),
    image("main", "08-photo-08.jpg", "Kitchen with cherry cabinets and red holiday flowers"),
    image("s1206843", "01-photo-01.jpg", "Kitchen with cherry cabinets and a range"),
    image("s1206843", "02-photo-02.jpg", "Range with a stainless hood and holiday greenery"),
    image("s1206843", "03-photo-03.jpg", "Breakfast area with red flowers and an antler chandelier"),
    image("s1206843", "04-photo-04.jpg", "Tiled backsplash with a decorative bird mural"),
    image("s1206843", "05-photo-05.jpg", "Glass-front cabinet with glassware"),
    image("s1206843", "06-photo-06.jpg", "Decorative bottles on a counter"),
    image("s1206843", "07-photo-07.jpg", "Cherry island with red holiday flowers"),
    image("s1206843", "08-photo-08.jpg", "Decorated Christmas tree in the home"),
  ],
};
