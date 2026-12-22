import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8501-flourtown-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8501-flourtown-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8501-flourtown-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8501-flourtown-ave-wyndmoor",
  title: "8501 Flourtown Ave, Wyndmoor",
  description:
    "Real estate photography of 8501 Flourtown Ave, a grand stone-and-stucco estate on gated, wooded grounds in Wyndmoor, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773943 },
    },
    {
      id: "s1654493",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1654493 },
    },
    {
      id: "s250251",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 250251 },
    },
  ],

  address: "8501 Flourtown Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8501 Flourtown Ave in April 2021, August 2024 and October 2024.",
    "The photos show a stately estate with a columned entry and gated drive, a checkerboard-floor hallway, a wood-paneled library with a fireplace, elegant formal rooms, a carriage house and sweeping lawns in autumn color.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Estate home with a porte-cochère beneath autumn trees"),
    image("main", "02-photo-02.jpg", "Close view of the stucco façade with shuttered windows and flower beds"),
    image("main", "03-photo-03.jpg", "Side of the house beside a mature tree"),
    image("main", "04-photo-04.jpg", "Rear of the house with a balcony overlooking a sunny lawn"),
    image("main", "05-photo-05.jpg", "Paneled front door detail"),
    image("main", "06-photo-06.jpg", "Corner of the house with a dormer window"),
    image("main", "07-photo-07.jpg", "Estate seen through autumn trees across the lawn"),
    image("main", "08-photo-08.jpg", "Front of the house with a curved drive and autumn foliage"),
    image("s1654493", "01-photo-01.jpg", "Wide front view of the estate and landscaped grounds"),
    image("s1654493", "02-photo-02.jpg", "Columned entry portico with white trim"),
    image("s1654493", "03-photo-03.jpg", "Close-up of a colorful decorative mosaic panel"),
    image("s1654493", "04-photo-04.jpg", "Powder room with a vessel sink and gold accents"),
    image("s1654493", "05-photo-05.jpg", "Long hallway with a black-and-white checkerboard floor"),
    image("s1654493", "06-photo-06.jpg", "Empty room with dark wood floors and a fireplace"),
    image("s1654493", "07-photo-07.jpg", "Bright room with wood floors and tall windows"),
    image("s1654493", "08-photo-08.jpg", "Iron entry gates between stone pillars"),
    image("s250251", "01-photo-01.jpg", "Estate front across a wide lawn and circular drive"),
    image("s250251", "02-photo-02.jpg", "Entry with a checkerboard floor opening to a paneled room"),
    image("s250251", "03-photo-03.jpg", "Wood-paneled library with a fireplace and wood floors"),
    image("s250251", "04-photo-04.jpg", "Living room with a chandelier and a white fireplace"),
    image("s250251", "05-photo-05.jpg", "Close-up of brass door hardware"),
    image("s250251", "06-photo-06.jpg", "Stone carriage house with a cupola"),
    image("s250251", "07-photo-07.jpg", "Bathroom with a glass shower and white tile"),
    image("s250251", "08-photo-08.jpg", "Wide lawn and trees seen from a stone terrace"),
  ],
};
