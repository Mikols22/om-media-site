import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/irish-meetinghouse-rd-bedminster-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/irish-meetinghouse-rd-bedminster-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/irish-meetinghouse-rd-bedminster-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "irish-meetinghouse-rd-bedminster-township",
  title: "Irish Meetinghouse Rd, Bedminster Township",
  description:
    "Aerial land photography of open farmland and hedgerows along Irish Meetinghouse Rd in Bedminster Township, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-04",
      source: { system: "hdphotohub", siteId: 335938 },
    },
  ],

  address: "Irish Meetinghouse Rd, Bedminster Township, PA",
  locality: "Bedminster Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Bedminster Township land listing from the air in August 2021. The drone views show a patchwork of green and golden fields divided by wooded hedgerows, rolling off toward the horizon.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of woodland bordering open fields"),
    image("main", "02-photo-02.jpg", "Aerial view of fields divided by tree-lined hedgerows"),
    image("main", "03-photo-03.jpg", "Aerial view of a patchwork of green and golden fields"),
    image("main", "04-photo-04.jpg", "High aerial view of farmland stretching to the horizon"),
    image("main", "05-photo-05.jpg", "Aerial view of rolling fields and wooded borders"),
    image("main", "06-photo-06.jpg", "Aerial view of hedgerows framing open pasture"),
    image("main", "07-photo-07.jpg", "Aerial view of farmland under a blue sky"),
    image("main", "08-photo-08.jpg", "Aerial view of a long field between wooded hedgerows"),
  ],
};
