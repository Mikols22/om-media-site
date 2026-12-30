import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/238-e-state-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/238-e-state-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/238-e-state-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "238-e-state-st-doylestown",
  title: "238 E State St, Doylestown",
  description:
    "Real estate photography of 238 E State St, a renovated home with a brick hearth, a chef's range and a covered porch in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-09",
      source: { system: "hdphotohub", siteId: 476844 },
    },
  ],

  address: "238 E State St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 238 E State St for Lisa Povlow in February 2022. The listing shows a brick fireplace living room with a statement chandelier, a professional range set into a brick alcove and a covered porch above a two-car carriage-door garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home and its neighbourhood in Doylestown"),
    image("main", "02-photo-02.jpg", "Exposed brick wall with a vintage Edison wall sconce"),
    image("main", "03-photo-03.jpg", "Professional range set into a brick alcove under a stainless hood"),
    image("main", "04-photo-04.jpg", "Living room with a brick fireplace, round chandelier and staircase"),
    image("main", "05-photo-05.jpg", "Sitting nook with a blue chair beside a window"),
    image("main", "06-photo-06.jpg", "Bedroom with a tufted headboard, navy bedding and floral curtains"),
    image("main", "07-photo-07.jpg", "Covered porch above two white carriage-style garage doors"),
    image("main", "08-photo-08.jpg", "Covered porch with a dark bench and rocking chair"),
  ],
};
