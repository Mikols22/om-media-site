import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-house-from-teardown-to-trim-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-house-from-teardown-to-trim-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-house-from-teardown-to-trim-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbum7o02on3mnpukfwgslv. */
export const project: Project = {
  slug: "a-house-from-teardown-to-trim-new-hope",
  title: "A New Home, From First Frame to Final Trim",
  description:
    "A full build record in New Hope for Gemmi Construction — the old house coming down, the footings, the pour, the envelope, the stone, and the trim.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-09-22",
      source: { system: "crm", projectId: "cmnnbum7o02on3mnpukfwgslv" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Aerial photography", "Detail photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "General Contractor",
      company: "Gemmi Construction Inc",
    },
  ],

  intro: [
    "Most builders have photographs of finished houses and nothing of how they got there, which is the wrong way round: the finished house looks like every other finished house, and the sequence is the part only that builder can show.",
    "This covers one address from the excavator taking the old structure down to a screw going into trim. Demolition, footings, the pump boom, the pour, spray foam, stone, carpentry.",
    "The tool frames are deliberate. A chop saw throwing sparks and a drill driving into timber are what the work actually looks like, and a trade client can use those far more often than another elevation.",
    "The last frame is the stone elevation finished. It means something here because you have watched the hole it came out of.",
  ],

  images: [
    image("main", "01-demolition.jpg", "The excavator taking the old house"),
    image("main", "02-cleared-site.jpg", "The site, cleared"),
    image("main", "03-footings.jpg", "Footings"),
    image("main", "04-pump-boom.jpg", "The pump boom over the site"),
    image("main", "05-the-pour.jpg", "The pour"),
    image("main", "06-spray-foam.jpg", "Spray foam going on"),
    image("main", "07-hand-on-foam.jpg", "A hand on the cured foam"),
    image("main", "08-mason-on-scaffold.jpg", "The mason on the scaffold"),
    image("main", "09-level-on-stone.jpg", "Setting a level on the stone"),
    image("main", "10-chop-saw.jpg", "The chop saw"),
    image("main", "11-driving-a-screw.jpg", "Driving a screw"),
    image("main", "12-the-screw-tray.jpg", "The screw tray"),
    image("main", "13-reading-the-plans.jpg", "Reading the plans"),
    image("main", "14-finished-elevation.jpg", "The finished stone elevation"),
  ],
};
