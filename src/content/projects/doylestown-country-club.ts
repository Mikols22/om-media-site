import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/doylestown-country-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/doylestown-country-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/doylestown-country-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "doylestown-country-club",
  title: "Doylestown Country Club",
  description:
    "A full club shoot at Doylestown Country Club — the course from the air, the bar and dining rooms, the terrace, the pro shop and the simulator.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-13",
      source: { system: "hdphotohub", siteId: 2562433 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["golf-courses"],
  services: ["Hospitality photography", "Architectural photography", "Aerial photography", "Lifestyle photography"],

  credits: [
    {
      name: "Doylestown Country Club",
      role: "Client",
    },
  ],

  intro: [
    "A club is several businesses under one roof and each one sells to a different person. Golf sells to the golfer, the dining rooms sell to their family, the terrace sells weddings, and the simulator sells the months when nobody can play outside.",
    "So the set covers all of them rather than leaning on the course. The aerials place it; the bar, the dining rooms and the lounges are shot as the rooms members actually sit in; the pro shop and the simulator are the parts a prospective member never sees on a website and always asks about.",
    "Shot in October, which is the right month here — the course has turned, and the light through the arched windows is low enough to put warmth into rooms that read flat at midday.",
    "The frames with people in them are doing a specific job. An empty clubhouse proves the building exists. A full one proves it is used, and that is the harder thing to show.",
  ],

  images: [
    image("main", "01-aerial-clubhouse.jpg", "The clubhouse and course from the air"),
    image("main", "02-course-autumn.jpg", "The course in autumn"),
    image("main", "03-clubhouse-entrance.jpg", "The clubhouse entrance"),
    image("main", "04-the-bar.jpg", "The bar under its arched windows"),
    image("main", "05-dining-to-the-course.jpg", "The dining room, looking out to the course"),
    image("main", "06-vaulted-lounge.jpg", "The vaulted lounge"),
    image("main", "07-lounge-fireplace.jpg", "The lounge fireplace"),
    image("main", "08-covered-terrace.jpg", "The covered terrace"),
    image("main", "09-chairs-on-the-lawn.jpg", "Chairs on the lawn above the course"),
    image("main", "10-pro-shop.jpg", "The pro shop"),
    image("main", "11-the-simulator.jpg", "The simulator bay"),
    image("main", "12-a-round-indoors.jpg", "A round indoors"),
    image("main", "13-at-the-bar.jpg", "At the bar"),
    image("main", "14-dinner.jpg", "Dinner in the dining room"),
  ],
};
