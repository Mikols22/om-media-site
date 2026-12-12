import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/120-broadway-new-york";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/120-broadway-new-york/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/120-broadway-new-york.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtb6b31i0001la04byrnmyrg. */
export const project: Project = {
  slug: "120-broadway-new-york",
  title: "120 Broadway",
  description:
    "A tenant floor and roof terrace at 120 Broadway, photographed for Silverstein Properties — oak and glass inside, lower Manhattan from the parapet, and the terrace in use at golden hour.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-11-28",
      source: { system: "crm", projectId: "cmtb6b31i0001la04byrnmyrg" },
    },
  ],

  locality: "New York, NY",

  industries: ["commercial", "lifestyle"],
  services: ["Architectural photography", "Interior photography", "Lifestyle photography"],

  credits: [
    {
      name: "Courtney Squicciarini",
      role: "Client",
      company: "Silverstein Properties",
    },
  ],

  intro: [
    "Commercial space is leased on two things: what the floor can do, and what the windows look at. So the set splits in half and both halves are shot properly.",
    "Inside is oak, glass and black steel — conference rooms, an open floor planted down the middle, a pantry, a reception. Shot square-on and evenly lit, because a tenant broker is reading these for plan and finish, not for mood.",
    "The terrace is the other argument. It runs along the parapet with the Woolworth Building on one side and the harbour on the other, and it is photographed from late afternoon into dark — the hour it is actually used.",
    "The night frames of One World Trade and the Oculus are there to place the building. A floor plan tells a tenant the square footage; these tell them the address.",
    "The last frames are the terrace with people on it. An empty terrace proves the view exists; an occupied one proves it gets used, and that is the harder thing to sell.",
  ],

  images: [
    image("main", "01-terrace-tower.jpg", "The roof terrace, tower beyond"),
    image("main", "02-terrace-woolworth.jpg", "The terrace looking to the Woolworth Building"),
    image("main", "03-harbour-sunset.jpg", "The harbour at sunset from the terrace"),
    image("main", "04-harbour-wide.jpg", "The harbour, wide, late light"),
    image("main", "05-conference-table.jpg", "The long oak conference table"),
    image("main", "06-open-floor.jpg", "The open floor and its planting"),
    image("main", "07-glass-corridor.jpg", "The glazed corridor"),
    image("main", "08-timber-counter.jpg", "High stools at the timber counter"),
    image("main", "09-reception.jpg", "The timber reception"),
    image("main", "10-pantry.jpg", "The pantry"),
    image("main", "11-woolworth-close.jpg", "The Woolworth Building, close"),
    image("main", "12-one-wtc-night.jpg", "One World Trade at night"),
    image("main", "13-oculus-night.jpg", "The Oculus after dark"),
    image("main", "14-terrace-sunset.jpg", "The terrace at sunset"),
    image("main", "15-terrace-golden-hour.jpg", "The terrace at golden hour, in use"),
    image("main", "16-terrace-benches.jpg", "On the benches along the parapet"),
    image("main", "17-conversation-skyline.jpg", "Conversation against the skyline"),
    image("main", "18-under-the-trees.jpg", "Under the trees on the terrace"),
    image("main", "19-sunset-silhouettes.jpg", "Silhouettes as the sun goes down"),
  ],
};
