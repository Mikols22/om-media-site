import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/234-bobwhite-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/234-bobwhite-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/234-bobwhite-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "234-bobwhite-rd-new-hope",
  title: "234 Bobwhite Rd, New Hope",
  description:
    "Real estate photography of 234 Bobwhite Rd, a cream two-story home with stone accents, a rear balcony and landscaped lawn in a New Hope, PA community, listed by Dana Lansing. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 539679 },
    },
  ],

  address: "234 Bobwhite Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 234 Bobwhite Rd in April 2022.",
    "The photos show a stone-trimmed front with an arched window, a paver driveway, a two-level rear balcony overlooking the lawn and the community's daffodil-lined entrance sign.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with an arched window framed by spring trees"),
    image("main", "02-photo-02.jpg", "Home with a two-car garage and paved driveway"),
    image("main", "03-photo-03.jpg", "Paver driveway leading out between green lawns and trees"),
    image("main", "04-photo-04.jpg", "Front view of the home with landscaped beds"),
    image("main", "05-photo-05.jpg", "Side view of the cream home across the lawn"),
    image("main", "06-photo-06.jpg", "Rear of the home with a balcony over the patio"),
    image("main", "07-photo-07.jpg", "Stone-accented front with a bay window and shrubs"),
    image("main", "08-photo-08.jpg", "Community entrance sign surrounded by daffodils"),
  ],
};
