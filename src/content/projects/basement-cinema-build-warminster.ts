import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/basement-cinema-build-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/basement-cinema-build-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/basement-cinema-build-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbufzm02f73mnpqlghs3dq. */
export const project: Project = {
  slug: "basement-cinema-build-warminster",
  title: "A Private Basement Cinema — Total Pro Contracting",
  description:
    "A basement taken from bare framing to a finished cinema, photographed through the build — the crew at work, then the room they made.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-03-17",
      source: { system: "crm", projectId: "cmnnbufzm02f73mnpqlghs3dq" },
    },
  ],

  locality: "Warminster, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Interior photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "Most construction photography is an afterthought: someone remembers at the end and shoots the finished room. This was documented as it went, which is why there is a frame of the joists before anything was closed up and a frame of the same space with tiered recliners in it.",
    "The crew are in a good part of this on purpose. A contractor's best argument is not the room — anyone can photograph a finished room — it is the people who built it, working.",
    "The marble floor went in over several days and is photographed as a sequence: cutting, setting, levelling. That is the part clients never see and the part that decides whether the job is any good.",
  ],

  images: [
    image("main", "01-framing-before.jpg", "The basement framed out and open, services exposed between the joists"),
    image("main", "02-crew-cutting.jpg", "A carpenter cutting timber on the saw bench amid the framing"),
    image("main", "03-working-overhead.jpg", "Working overhead between the floor joists"),
    image("main", "04-crew-framing.jpg", "Two of the crew framing out a wall in the open basement"),
    image("main", "05-cinema-finished.jpg", "The finished cinema with tiered recliners and lit cove detail"),
    image("main", "06-cinema-wide.jpg", "The cinema from the back of the room, screen wall ahead"),
    image("main", "07-concession-bar.jpg", "The concession bar with a glazed fridge and timber counter"),
    image("main", "08-marble-bar-top.jpg", "Marble bar top running behind the recliner seating"),
    image("main", "09-brass-sconce.jpg", "A brass lantern sconce on the panelled wall"),
    image("main", "10-panelled-room.jpg", "The finished panelled room with its marble floor laid"),
  ],
};
