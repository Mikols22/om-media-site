import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/client-evening-lincoln-financial-field";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/client-evening-lincoln-financial-field/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/client-evening-lincoln-financial-field.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "client-evening-lincoln-financial-field",
  title: "A Client Evening at Lincoln Financial Field",
  description:
    "A client evening for Gormley Furlong Wealth Advisory Group of Janney, held in the Tunnel Club at Lincoln Financial Field.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-16",
      source: { system: "hdphotohub", siteId: 2605810 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["events"],
  services: ["Event photography", "Portraits", "Food photography"],

  credits: [
    {
      name: "Gormley Furlong Wealth Advisory Group",
      role: "Client",
    },
  ],

  intro: [
    "Corporate events are photographed for the people who were not there. The firm wants to show prospective clients what an evening with them is like, so the set has to carry the room — the dinner, the speakers, the guests listening — and not just the handshakes.",
    "The venue does a lot of the work. The team portrait was taken on the field at dusk before the doors opened, with the stadium lit and the sky still coloured, and the trophies and the ring gave guests something to stand beside all evening. Inside, the Tunnel Club is dark and lit from the screens, so the presentation frames are exposed for the speaker and the slide together.",
  ],

  images: [
    image("main", "01-team-on-field.jpg", "The advisory team on the field at dusk"),
    image("main", "02-stadium-dusk.jpg", "The stadium at dusk before the event"),
    image("main", "03-tunnel-club.jpg", "Hosts at the entrance to the Tunnel Club"),
    image("main", "04-dinner.jpg", "Guests at dinner in the Tunnel Club"),
    image("main", "05-plated-dinner.jpg", "Plated salmon on the pass"),
    image("main", "06-coffee-station.jpg", "The coffee and dessert station"),
    image("main", "07-speaker.jpg", "A speaker at the podium"),
    image("main", "08-presentation.jpg", "Guests watching the presentation"),
    image("main", "09-trophies.jpg", "The trophies on display"),
    image("main", "10-championship-ring.jpg", "A guest showing the championship ring"),
    image("main", "11-team-with-trophies.jpg", "The team with the trophies"),
  ],
};
