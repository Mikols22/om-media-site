import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/yardley-athletic-complex";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/yardley-athletic-complex/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/yardley-athletic-complex.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtipq6uv0001lh04cvxztpbb. */
export const project: Project = {
  slug: "yardley-athletic-complex",
  title: "Athletic Complex Aerials — Yardley",
  description:
    "Aerial and ground photography of a school athletic complex in Yardley — track, turf field, courts and playgrounds, shot in one morning.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-09-03",
      source: { system: "crm", projectId: "cmtipq6uv0001lh04cvxztpbb" },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Aerial photography", "Facility photography"],


  intro: [
    "A facility shoot rather than a property one. The crest at the centre circle is the frame the client needed, and it only exists from directly overhead.",
    "Flown and shot in a single morning: the track and turf field from the air, the courts and playgrounds from above and at eye level, and the building itself from the field.",
    "Facilities like these are usually photographed badly from the sideline. The whole argument for a drone is in the first two frames.",
  ],

  images: [
    image("main", "01-aerial-track-crest.jpg", "Overhead aerial of the running track and turf field with the crest at the centre circle"),
    image("main", "02-aerial-track-oblique.jpg", "The track and field from an angle with the school building along one side"),
    image("main", "03-playground.jpg", "Playground equipment on a surfaced play area beside the school building"),
    image("main", "04-playground-wide.jpg", "The playground from the far side with the brick school building behind"),
    image("main", "05-aerial-campus.jpg", "Aerial over the whole campus, fields and parking laid out below"),
    image("main", "06-field-ground-level.jpg", "The turf field and track from ground level with the building beyond"),
    image("main", "07-aerial-courts.jpg", "Overhead aerial of the play area and courts beside the running track"),
    image("main", "08-aerial-courts-two.jpg", "Second overhead of the courts and playground against the blue surfacing"),
  ],
};
