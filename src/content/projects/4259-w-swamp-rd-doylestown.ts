import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4259-w-swamp-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4259-w-swamp-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4259-w-swamp-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4259-w-swamp-rd-doylestown",
  title: "4259 W Swamp Rd, Doylestown",
  description:
    "Office space in Doylestown for lease — finished suites with a boardroom and kitchen, and more space being fitted out.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-27",
      source: { system: "hdphotohub", siteId: 2777917 },
    },
  ],

  address: "4259 W Swamp Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kylie Miller",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A commercial listing photographed for leasing: the finished suite first — reception, boardroom, offices and kitchen — and then the newly fitted spaces, so a prospective tenant can see both what is ready now and the standard the rest is being built to.",
  ],

  images: [
    image("main", "01-reception.jpg", "The reception area"),
    image("main", "02-meeting-room.jpg", "A small meeting room"),
    image("main", "03-boardroom.jpg", "The boardroom"),
    image("main", "04-office.jpg", "A private office"),
    image("main", "05-kitchen.jpg", "The office kitchen"),
    image("main", "06-pantry.jpg", "A coffee station"),
    image("main", "07-suite.jpg", "A suite with new floors"),
    image("main", "08-break-room.jpg", "A break room in blue cabinetry"),
    image("main", "09-corridor.jpg", "The corridor between suites"),
    image("main", "10-lobby.jpg", "The lobby"),
  ],
};
