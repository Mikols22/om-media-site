import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3700-christopher-day-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3700-christopher-day-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3700-christopher-day-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3700-christopher-day-rd-doylestown",
  title: "3700 Christopher Day Rd, Doylestown",
  description:
    "Real estate photography of 3700 Christopher Day Rd, a colonial with a front porch and white picket fence in Doylestown, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-29",
      source: { system: "hdphotohub", siteId: 387209 },
    },
  ],

  address: "3700 Christopher Day Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in September 2021. The photos show a crisp white kitchen, a shuttered dining room under a chandelier, a finished lower-level family room and a string-lit back patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey colonial with a covered front porch and white picket fence on a quiet Doylestown street"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier, hardwood floors and white plantation shutters"),
    image("main", "03-photo-03.jpg", "White kitchen with a stone tile backsplash, gas cooktop and stainless range hood"),
    image("main", "04-photo-04.jpg", "Paved back patio with outdoor seating under string lights beside vinyl siding"),
    image("main", "05-photo-05.jpg", "Finished lower-level family room with a sectional sofa and built-in bookshelves"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark wood vanity, white countertop and glass-enclosed shower"),
    image("main", "07-photo-07.jpg", "Laundry room with a front-loading washer, white cabinetry and open shelving"),
    image("main", "08-photo-08.jpg", "Rear driveway leading to a detached two-car garage behind a white vinyl fence"),
  ],
};
