import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/304-brentford-rd-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/304-brentford-rd-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/304-brentford-rd-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "304-brentford-rd-haverford",
  title: "304 Brentford Rd, Haverford",
  description:
    "A stone Tudor in Haverford, fully renovated inside — a marble-island kitchen, bright art-filled rooms, and a terrace in the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2172786 },
    },
    {
      id: "s2217836",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2217836 },
    },
  ],

  address: "304 Brentford Rd, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Fern Vernick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The outside is classic Main Line Tudor, photographed at dusk with every window lit. The inside has been completely redone in white with herringbone oak, a kitchen in book-matched marble, and the owner's bold art on every wall.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone Tudor at dusk"),
    image("main", "02-front.jpg", "The stone front"),
    image("main", "03-door.jpg", "The arched front door"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen and its marble island"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-study.jpg", "The study"),
    image("main", "08-stair.jpg", "The stair from above"),
    image("main", "09-family-room.jpg", "The family room"),
    image("main", "10-terrace.jpg", "The garden terrace"),
    image("s2217836", "01-photo-01.jpg", "304 Brentford Rd, Haverford — photo 1"),
    image("s2217836", "02-photo-02.jpg", "304 Brentford Rd, Haverford — photo 2"),
    image("s2217836", "03-photo-03.jpg", "304 Brentford Rd, Haverford — photo 3"),
    image("s2217836", "04-photo-04.jpg", "304 Brentford Rd, Haverford — photo 4"),
    image("s2217836", "05-photo-05.jpg", "304 Brentford Rd, Haverford — photo 5"),
    image("s2217836", "06-photo-06.jpg", "304 Brentford Rd, Haverford — photo 6"),
    image("s2217836", "07-photo-07.jpg", "304 Brentford Rd, Haverford — photo 7"),
    image("s2217836", "08-photo-08.jpg", "304 Brentford Rd, Haverford — photo 8"),
  ],
};
