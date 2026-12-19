import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mason-cottage-cape-may";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mason-cottage-cape-may/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mason-cottage-cape-may.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mason-cottage-cape-may",
  title: "The Mason Cottage — Cape May",
  description:
    "A Victorian bed and breakfast in Cape May — the guest rooms, the parlour, breakfast, and the house lit up on its street at dusk.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-02-19",
      source: { system: "hdphotohub", siteId: 1929660 },
    },
  ],

  locality: "Cape May, NJ",

  industries: ["hospitality"],
  services: ["Hospitality photography", "Interior photography", "Food photography"],

  credits: [
    {
      name: "Kimberly Gilbert",
      role: "Innkeeper",
    },
  ],

  intro: [
    "An inn sells rooms one at a time, so every guest room gets a frame that a booking site can use on its own: the bed, the window and the wallpaper, each room's own pattern and colour, with the period furniture kept in. The baths and the small touches — the monogrammed robes, a claw-foot tub with a book and a glass of wine — are what guests remember, and they are shot close.",
    "The house itself is photographed at dusk from across the street, porches lit, because that is the picture that says Cape May before anyone reads a word. Breakfast is shot on the morning, plated as it is served.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The inn at dusk from across the street"),
    image("main", "02-street.jpg", "The street outside at twilight"),
    image("main", "03-parlour.jpg", "The parlour with its fireplace and period furniture"),
    image("main", "04-dining-room.jpg", "The breakfast room set for guests"),
    image("main", "05-breakfast.jpg", "Fresh fruit served at breakfast"),
    image("main", "06-suite.jpg", "A suite with a fireplace and sitting area"),
    image("main", "07-guest-room.jpg", "A guest room bed under a gilt bracket"),
    image("main", "08-yellow-room.jpg", "A guest room in yellow with a fireplace"),
    image("main", "09-red-room.jpg", "A guest room in red damask"),
    image("main", "10-tub.jpg", "A claw-foot tub with a bath caddy and book"),
    image("main", "11-mugs.jpg", "The inn's own mugs on the sideboard"),
  ],
};
