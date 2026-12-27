import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6610-lower-york-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6610-lower-york-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6610-lower-york-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6610-lower-york-rd-new-hope",
  title: "6610 Lower York Rd, New Hope",
  description:
    "Real estate photography of 6610 Lower York Rd, a commercial building with salon and treatment rooms in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-08",
      source: { system: "hdphotohub", siteId: 826201 },
    },
  ],

  address: "6610 Lower York Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6610 Lower York Rd in January 2023, including a twilight exterior.",
    "The photos show a glowing storefront, a parking lot, salon stations with large mirrors, a lounge with a window seat and bright treatment rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Twilight exterior of the building glowing with interior light"),
    image("main", "02-photo-02.jpg", "Aerial view of the building and its parking lot"),
    image("main", "03-photo-03.jpg", "Reception area with a table, chairs and pendant lights"),
    image("main", "04-photo-04.jpg", "Salon stations with tall framed mirrors and styling chairs"),
    image("main", "05-photo-05.jpg", "Lounge with a grey cushioned window seat"),
    image("main", "06-photo-06.jpg", "Treatment room with a blue accent wall and a white railing"),
    image("main", "07-photo-07.jpg", "Treatment room with a reclining chair and sconce"),
    image("main", "08-photo-08.jpg", "Front of the building with its covered entrance and signage"),
  ],
};
