import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/110-pine-valley-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/110-pine-valley-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/110-pine-valley-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmu7c6eos0001jt04f7t65984. */
export const project: Project = {
  slug: "110-pine-valley-rd-doylestown",
  title: "110 Pine Valley Rd, Doylestown",
  description:
    "A Doylestown property where the grounds are the listing — a private tennis court, a pool in mature gardens, and twilight frames of both.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-22",
      source: { system: "crm", projectId: "cmu7c6eos0001jt04f7t65984" },
    },
  ],

  address: "110 Pine Valley Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "Some houses are sold by their rooms. This one is sold by everything around them: a full-size tennis court, a pool ringed with hydrangeas, bluestone terraces, and lawns under oaks old enough to shade half of them.",
    "So the selection is deliberately weighted outside. Two twilight frames with the house lit, two aerials to show the court and the whole parcel, and the rest at ground level through the gardens.",
    "The brick paver with the cast medallion set into it is in here for a reason. On a property that has been gardened for decades, those details are the evidence.",
  ],

  images: [
    image("main", "01-twilight-house.jpg", "The house at dusk with the windows lit and the lawn running out in front"),
    image("main", "02-twilight-pool.jpg", "The pool at twilight with hydrangeas along the far side and the house lit behind"),
    image("main", "03-front-brick.jpg", "Brick front elevation with green shutters behind a white picket fence"),
    image("main", "04-pool-hydrangeas.jpg", "The pool from the terrace with hydrangeas banked along the planting beds"),
    image("main", "05-aerial-tennis-court.jpg", "Overhead aerial of the private tennis court set into the lawn and planting"),
    image("main", "06-aerial-property.jpg", "Aerial over the whole property showing the house, court and gardens together"),
    image("main", "07-pool-summer.jpg", "The pool in full sun with the terrace and loungers along one side"),
    image("main", "08-lawn-oak.jpg", "Lawn under a mature oak with the house visible through the planting"),
    image("main", "09-lawn-wide.jpg", "Wide lawn running to the treeline under a blue sky"),
    image("main", "10-paver-medallion.jpg", "Detail of a cast medallion set into the brick paving"),
    image("main", "11-bluestone-terrace.jpg", "Bluestone terrace with a table and umbrella beside the planting beds"),
    image("main", "12-pool-through-planting.jpg", "The pool seen through the shrub border from the far side of the garden"),
    image("main", "13-pool-from-lawn.jpg", "The pool from the lawn with the house and mature trees behind"),
  ],
};
