import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/cabinetry-new-hope-glen-eagles";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/cabinetry-new-hope-glen-eagles/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/cabinetry-new-hope-glen-eagles.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtvyc01jy3mnprh95rbd8. */
export const project: Project = {
  slug: "cabinetry-new-hope-glen-eagles",
  title: "Custom Cabinetry — New Hope",
  description:
    "A cabinetmaker's kitchen and mudroom — hidden pantry doors, a plaster hood, and a drawer built for the dog.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-08-13",
      source: { system: "crm", projectId: "cmnnbtvyc01jy3mnprh95rbd8" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "Millwork photography is close-up work. The whole value is in things most photographs skip: how a door sits in its frame, where the hinge is hidden, the profile of a moulding where it turns a corner.",
    "The two best frames here are the pantry door standing open where a moment earlier it was a wall, and the drawer that pulls out as a dog's feeding station. Those are the ones a cabinetmaker shows people.",
  ],

  images: [
    image("main", "01-kitchen-blue-island.jpg", "Kitchen with a blue-grey island and rattan stools under pendants"),
    image("main", "02-breakfast-banquette.jpg", "Breakfast room with a banquette and an oak table in the bay"),
    image("main", "03-hidden-pantry.jpg", "A concealed pantry door standing open in the run of cabinetry"),
    image("main", "04-glazed-dresser.jpg", "Glass-fronted dresser with arched glazing bars and white interiors"),
    image("main", "05-plaster-hood.jpg", "Plaster hood over the range against a marble splashback"),
    image("main", "06-pot-filler.jpg", "Brass pot filler and range detail against marble"),
    image("main", "07-mudroom-lockers.jpg", "Mudroom with an oak bench and painted lockers above"),
    image("main", "08-coat-hooks.jpg", "Coat hooks on beadboard with a leather bag hanging"),
    image("main", "09-dog-drawer.jpg", "A pull-out drawer built as a dog feeding station"),
    image("main", "10-moulding-corner.jpg", "Detail of a painted moulding turning a corner"),
  ],
};
