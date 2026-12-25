import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/workshop-philadelphia-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/workshop-philadelphia-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/workshop-philadelphia-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "workshop-philadelphia-ford-3",
  title: "A Workshop and Studio — Ford 3 Architects",
  description:
    "Architectural and documentary photography of industrial workshop and studio spaces in Philadelphia for Ford 3 Architects, showing foundry equipment, woodworking benches and makers at work, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-20",
      source: { system: "hdphotohub", siteId: 1056798 },
    },
    {
      id: "s1031332",
      label: "June 2023",
      date: "2023-06-30",
      source: { system: "hdphotohub", siteId: 1031332 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed these Philadelphia workshops for Ford 3 Architects across June and July 2023.",
    "The photos capture a working foundry with crucibles and castings, precise woodworking and joinery in progress, close-up details of tools and patterns, and the brick industrial building that houses it all.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Foundry floor with furnace, tools and equipment"),
    image("main", "02-photo-02.jpg", "Craftsman in protective gear working in the foundry"),
    image("main", "03-photo-03.jpg", "Close-up of cast metal letters and patterns"),
    image("main", "04-photo-04.jpg", "Metal casting on a workbench"),
    image("main", "05-photo-05.jpg", "Red cast sculpture form in the workshop"),
    image("main", "06-photo-06.jpg", "Close-up of a rough cast metal piece"),
    image("main", "07-photo-07.jpg", "Metal letter castings laid out on a rack"),
    image("main", "08-photo-08.jpg", "Kiln opening glowing with heat"),
    image("s1031332", "01-photo-01.jpg", "Woodworker at a bench in a bright workshop"),
    image("s1031332", "02-photo-02.jpg", "Craftsman working at a machine on a blue workbench"),
    image("s1031332", "03-photo-03.jpg", "Close-up of wooden joinery and clamps"),
    image("s1031332", "04-photo-04.jpg", "Metal hardware piece resting on a wood surface"),
    image("s1031332", "05-photo-05.jpg", "Woodworker assembling a piece by hand"),
    image("s1031332", "06-photo-06.jpg", "Workshop bench with tools and materials"),
    image("s1031332", "07-photo-07.jpg", "Woodworking machine in the studio"),
    image("s1031332", "08-photo-08.jpg", "Brick industrial building on a city street"),
  ],
};
