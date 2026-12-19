import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lookaway-golf-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lookaway-golf-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lookaway-golf-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "lookaway-golf-club",
  title: "Lookaway Golf Club",
  description:
    "A club shoot at Lookaway Golf Club in New Hope — the course at sunrise in June and again in October colour, the stone clubhouse, the pro shop, and members on the range.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October",
      date: "2022-10-10",
      source: { system: "hdphotohub", siteId: 662927 },
    },
    {
      id: "s662899",
      label: "July 2022",
      date: "2022-07-15",
      source: { system: "hdphotohub", siteId: 662899 },
    },
    {
      id: "s588274",
      label: "June",
      date: "2022-06-07",
      source: { system: "hdphotohub", siteId: 588274 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["golf-courses"],
  services: ["Hospitality photography", "Architectural photography", "Lifestyle photography"],

  credits: [
    {
      name: "Lookaway Golf Club",
      role: "Client",
    },
  ],

  intro: [
    "The first frame is the whole reason to be there at that hour: sprinklers running across the fairway with the sun still low, which is a picture of a course that cannot be taken at any other time of day.",
    "After that the shoot splits the way a club does. The course for golfers, the clubhouse and terrace for everyone they bring, the pro shop because it is a business of its own, and the range because that is where most members actually spend their time.",
    "Instruction gets real coverage rather than a token frame. A lesson in progress is the clearest evidence a club can show that it will take a beginner seriously, and it is what a prospective member is quietly worried about.",
    "Shot twice: in June, with the course at its fullest, and again in October from the air, when the trees turn and the low light gives every bunker its shape.",
  ],

  images: [
    image("main", "01-sunrise-aerial.jpg", "The course from the air at sunrise"),
    image("main", "02-autumn-green.jpg", "A green and its bunkers in autumn colour"),
    image("main", "03-bunkers-overhead.jpg", "Bunkers around a green from directly above"),
    image("main", "04-fairway.jpg", "A fairway lined with bunkers and turning trees"),
    image("main", "05-evening.jpg", "Bunkers under an evening sky"),
    image("main", "06-long-fairway.jpg", "A long fairway running between the woods"),
    image("main", "07-valley.jpg", "A fairway in the valley under the hills"),
    image("main", "08-course-aerial.jpg", "The course across the valley from the air"),
    image("s662899", "01-photo-01.jpg", "Lookaway Golf Club — photo 1"),
    image("s662899", "02-photo-02.jpg", "Lookaway Golf Club — photo 2"),
    image("s662899", "03-photo-03.jpg", "Lookaway Golf Club — photo 3"),
    image("s662899", "04-photo-04.jpg", "Lookaway Golf Club — photo 4"),
    image("s662899", "05-photo-05.jpg", "Lookaway Golf Club — photo 5"),
    image("s662899", "06-photo-06.jpg", "Lookaway Golf Club — photo 6"),
    image("s662899", "07-photo-07.jpg", "Lookaway Golf Club — photo 7"),
    image("s662899", "08-photo-08.jpg", "Lookaway Golf Club — photo 8"),
    image("s588274", "01-sunrise-sprinklers.jpg", "Sunrise over the course, sprinklers running"),
    image("s588274", "02-fairway-from-clubhouse.jpg", "The fairway from the clubhouse"),
    image("s588274", "03-across-the-water.jpg", "A hole across the water"),
    image("s588274", "04-green-and-flag.jpg", "A green and its flag"),
    image("s588274", "05-stone-clubhouse.jpg", "The stone clubhouse"),
    image("s588274", "06-the-pergola.jpg", "The pergola walk"),
    image("s588274", "07-terrace-umbrellas.jpg", "The terrace under its umbrellas"),
    image("s588274", "08-pro-shop.jpg", "The pro shop"),
    image("s588274", "09-shoes-on-display.jpg", "Shoes on display"),
    image("s588274", "10-the-staff-board.jpg", "The club's staff board"),
    image("s588274", "11-teeing-off.jpg", "Teeing off"),
    image("s588274", "12-shot-across-water.jpg", "A shot across the water"),
    image("s588274", "13-a-lesson.jpg", "A lesson on the range"),
    image("s588274", "14-basket-of-balls.jpg", "A basket of balls"),
  ],
};
