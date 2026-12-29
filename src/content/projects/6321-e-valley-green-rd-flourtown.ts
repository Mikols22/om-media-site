import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6321-e-valley-green-rd-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6321-e-valley-green-rd-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6321-e-valley-green-rd-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6321-e-valley-green-rd-flourtown",
  title: "6321 E Valley Green Rd, Flourtown",
  description:
    "Real estate photography of 6321 E Valley Green Rd, a white-painted home with a covered front porch, renovated white kitchen and patio in Flourtown, PA, listed by Team Whetzel. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-29",
      source: { system: "hdphotohub", siteId: 507044 },
    },
  ],

  address: "6321 E Valley Green Rd, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6321 E Valley Green Rd in March 2022.",
    "The photos show a columned front porch, bright rooms with wide-plank wood floors, a white kitchen with a farmhouse sink and a patio with an umbrella table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered front porch with white columns and a grey front door"),
    image("main", "02-photo-02.jpg", "Living room with wide-plank wood floors and pale blue walls"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless range, hood and marble-look counters"),
    image("main", "04-photo-04.jpg", "Open living area with white armchairs and a staircase"),
    image("main", "05-photo-05.jpg", "Bathroom with a marble-top double vanity and patterned tile"),
    image("main", "06-photo-06.jpg", "Main bedroom with an iron bed and home desk"),
    image("main", "07-photo-07.jpg", "Unfinished basement with open stairs"),
    image("main", "08-photo-08.jpg", "Rear patio with a red umbrella and dining set"),
  ],
};
