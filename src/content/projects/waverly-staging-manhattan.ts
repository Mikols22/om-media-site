import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/waverly-staging-manhattan";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/waverly-staging-manhattan/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/waverly-staging-manhattan.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "waverly-staging-manhattan",
  title: "Staging in Manhattan — Waverly Staging & Design",
  description:
    "A brand shoot for a New York staging firm — several staged apartments, and the team at work in them.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-12-19",
      source: { system: "hdphotohub", siteId: 2711004 },
    },
  ],

  locality: "New York, NY",

  industries: ["interior-design"],
  services: ["Brand photography", "Interior photography", "Lifestyle photography"],

  credits: [
    {
      name: "Waverly Staging & Design",
      role: "Stager",
    },
  ],

  intro: [
    "A staging company's portfolio has an odd problem: the rooms are beautiful and none of them stay. Every apartment is de-staged once it sells, so the photographs are the only record of the work, and they have to show what the firm does as well as what the room looked like.",
    "So this was shot as a brand set rather than an interiors set. The finished rooms are there — lofts with steel windows, a bedroom under framed prints, a dining table set against a corner window over the city — and so are the people placing the vase, adjusting the throw and talking a client through the space. That second half is what a staging firm is actually selling.",
  ],

  images: [
    image("main", "01-living-room.jpg", "Living room in front of tall windows over the city"),
    image("main", "02-loft-living.jpg", "A corner loft with black steel windows on two sides"),
    image("main", "03-open-plan.jpg", "An open-plan kitchen and dining room staged for sale"),
    image("main", "04-fireplace-room.jpg", "Curved sofa and sculptural chairs around a marble fireplace"),
    image("main", "05-styling-dining.jpg", "Styling the dining table under a brass pendant"),
    image("main", "06-consultation.jpg", "Talking a client through a staged living room"),
    image("main", "07-art-and-console.jpg", "Two red abstract canvases above a pale console"),
    image("main", "08-bedroom.jpg", "Upholstered bed and a marble-based lamp"),
    image("main", "09-bedroom-prints.jpg", "A bedroom under framed prints, warm bedside lamps"),
    image("main", "10-window-dining.jpg", "A round dining table against a window onto the street"),
    image("main", "11-bedroom-bench.jpg", "A member of the team at the foot of a staged bed"),
    image("main", "12-facade.jpg", "The carved stone front of one of the buildings"),
  ],
};
