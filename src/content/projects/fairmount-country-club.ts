import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/fairmount-country-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/fairmount-country-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/fairmount-country-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxnr7fy0001jo04gfv07vsh. */
export const project: Project = {
  slug: "fairmount-country-club",
  title: "Fairmount Country Club",
  description:
    "Fairmount Country Club in Chatham Township — the clubhouse at sunset and dusk, the renovated dining rooms and bar, and the terrace above the course.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-04-20",
      source: { system: "crm", projectId: "cmnxnr7fy0001jo04gfv07vsh" },
    },
    {
      id: "crm-2026-03",
      label: "March 2026",
      date: "2026-03-25",
      source: { system: "crm", projectId: "cmnnbt97a00iy3mnpkasc7p7s" },
    },
  ],

  locality: "Chatham Township, NJ",

  industries: ["golf-courses"],
  services: ["Architectural photography", "Interior photography", "Hospitality photography"],

  credits: [
    {
      name: "Fairmount Country Club",
      role: "Client",
    },
  ],

  intro: [
    "A club is three businesses sharing a building: the course, the dining rooms and the events calendar. Each one sells to a different person, so each one needed its own frames rather than a single walk-through.",
    "The exteriors are shot at the two ends of the day. A clubhouse in flat midday light is a large beige building; at sunset and again at dusk, with the interior lights carrying, it is the thing members are proud of.",
    "Inside, the renovation is blue and oak throughout, and the details are where it reads: brass taps at the bar, the glazed wine display, the crest on the timber wall, the blue carpet running the length of the corridor.",
    "The terrace is the frame that books weddings. It is photographed in the afternoon with the course open behind it and the tables already laid.",
  ],

  images: [
    image("main", "01-clubhouse-sunset.jpg", "The clubhouse at sunset above the course"),
    image("main", "02-clubhouse-dusk.jpg", "The clubhouse lit at dusk, seen across the green"),
    image("main", "03-green-bunkers.jpg", "A green and its bunkers"),
    image("main", "04-green-sunset.jpg", "The same green at sunset"),
    image("main", "05-blue-dining.jpg", "The blue dining room under its timber ceiling"),
    image("main", "06-dining-window-wall.jpg", "The dining room along the window wall"),
    image("main", "07-brass-taps.jpg", "Brass beer taps at the bar"),
    image("main", "08-back-bar.jpg", "The back bar and its bottles"),
    image("main", "09-wine-display.jpg", "The glazed wine display"),
    image("main", "10-corridor.jpg", "The corridor on its blue carpet"),
    image("main", "11-lounge-fireplace.jpg", "The lounge with the fireplace"),
    image("main", "12-terrace-course.jpg", "The terrace overlooking the course"),
    image("main", "13-terrace-tables.jpg", "The covered terrace set with tables"),
    image("main", "14-club-crest.jpg", "The club crest on the timber wall"),
    image("crm-2026-03", "01-photo-01.jpg", "Fairmount Country Club — photo 1"),
    image("crm-2026-03", "02-photo-02.jpg", "Fairmount Country Club — photo 2"),
    image("crm-2026-03", "03-photo-03.jpg", "Fairmount Country Club — photo 3"),
    image("crm-2026-03", "04-photo-04.jpg", "Fairmount Country Club — photo 4"),
    image("crm-2026-03", "05-photo-05.jpg", "Fairmount Country Club — photo 5"),
    image("crm-2026-03", "06-photo-06.jpg", "Fairmount Country Club — photo 6"),
    image("crm-2026-03", "07-photo-07.jpg", "Fairmount Country Club — photo 7"),
    image("crm-2026-03", "08-photo-08.jpg", "Fairmount Country Club — photo 8"),
    image("crm-2026-03", "09-photo-09.jpg", "Fairmount Country Club — photo 9"),
    image("crm-2026-03", "10-photo-10.jpg", "Fairmount Country Club — photo 10"),
  ],
};
