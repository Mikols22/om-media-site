import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7640-tohickon-hill-rd-point-pleasant";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7640-tohickon-hill-rd-point-pleasant/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7640-tohickon-hill-rd-point-pleasant.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7640-tohickon-hill-rd-point-pleasant",
  title: "7640 Tohickon Hill Rd, Point Pleasant",
  description:
    "Real estate photography of 7640 Tohickon Hill Rd, a wooded contemporary home with tiered decks and an open wood staircase in Point Pleasant, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-27",
      source: { system: "hdphotohub", siteId: 380802 },
    },
  ],

  address: "7640 Tohickon Hill Rd, Point Pleasant, PA",
  locality: "Point Pleasant, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Point Pleasant listing in September 2021. The photos show a home tucked into a dense tree canopy, with exposed wood beams, gallery walls of art and a shaded garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary wood-sided home with multiple tiered decks set among mature trees"),
    image("main", "02-photo-02.jpg", "Open living area with exposed wood beams, a wooden staircase and walls of windows"),
    image("main", "03-photo-03.jpg", "Sunlit sitting room with a gallery wall of artwork and hardwood floors"),
    image("main", "04-photo-04.jpg", "Aerial view over a dense green tree canopy surrounding the property"),
    image("main", "05-photo-05.jpg", "Aerial view of the house and its rooftops nestled in the woods"),
    image("main", "06-photo-06.jpg", "Garden patio with an umbrella table and chairs beneath tall trees"),
    image("main", "07-photo-07.jpg", "Entry gallery with slate tile flooring, framed art and a glass door"),
    image("main", "08-photo-08.jpg", "Open wood staircase beside a slate-blue accent wall and built-in desk"),
  ],
};
