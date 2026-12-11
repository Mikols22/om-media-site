import { projectDate, type Project } from "@/content/projects/types";
import { project as lakesideLowerLevelSpeakeasy } from "@/content/projects/lakeside-lower-level-speakeasy";
import { project as p2710RiverRdNewHope } from "@/content/projects/2710-river-rd-new-hope";
import { project as p10BerkshireWayMilford } from "@/content/projects/10-berkshire-way-milford";
import { project as p1006BuckinghamWayYardley } from "@/content/projects/1006-buckingham-way-yardley";
import { project as p104AddisDrSouthampton } from "@/content/projects/104-addis-dr-southampton";
import { project as p110PineValleyRdDoylestown } from "@/content/projects/110-pine-valley-rd-doylestown";
import { project as p1102SpruceLnConshohocken } from "@/content/projects/1102-spruce-ln-conshohocken";
import { project as p1121DeerRunRdOttsville } from "@/content/projects/1121-deer-run-rd-ottsville";
import { project as p117NStateStNewtown } from "@/content/projects/117-n-state-st-newtown";
import { project as p12CraigRdNeshanicStation } from "@/content/projects/12-craig-rd-neshanic-station";
import { project as p123CourtStNewtown } from "@/content/projects/123-court-st-newtown";
import { project as p12676thStAvalon } from "@/content/projects/126-76th-st-avalon";
import { project as p14MeadowbrookCtNewHope } from "@/content/projects/14-meadowbrook-ct-new-hope";
import { project as p166WOaklandAveDoylestown } from "@/content/projects/166-w-oakland-ave-doylestown";
import { project as p1740LenapeRdWestChester } from "@/content/projects/1740-lenape-rd-west-chester";
import { project as p1901PennsylvaniaAveFortWashington } from "@/content/projects/1901-pennsylvania-ave-fort-washington";
import { project as p2BurkeCirDoylestown } from "@/content/projects/2-burke-cir-doylestown";
import { project as p2203AtlanticAveLongport } from "@/content/projects/2203-atlantic-ave-longport";
import { project as p261S22ndStPhiladelphia } from "@/content/projects/261-s-22nd-st-philadelphia";
import { project as p269GlenmoorRdGladwyne } from "@/content/projects/269-glenmoor-rd-gladwyne";
import { project as p417CollegeAveHaverford } from "@/content/projects/417-college-ave-haverford";
import { project as p42HarbourtonWoodsvilleRdPennington } from "@/content/projects/42-harbourton-woodsville-rd-pennington";
import { project as p44BancroftMillsWilmington } from "@/content/projects/44-bancroft-mills-wilmington";
import { project as p44854thAveAvalon } from "@/content/projects/4485-4th-ave-avalon";
import { project as p480WhiteOakRdBlueBell } from "@/content/projects/480-white-oak-rd-blue-bell";
import { project as p5220LoveringDrDoylestown } from "@/content/projects/5220-lovering-dr-doylestown";
import { project as p562BrownsvilleRdSinkingSpring } from "@/content/projects/562-brownsville-rd-sinking-spring";
import { project as p6220SheaffLnFortWashington } from "@/content/projects/6220-sheaff-ln-fort-washington";
import { project as p7PicnicGroveRdFrenchtown } from "@/content/projects/7-picnic-grove-rd-frenchtown";
import { project as p701SturbridgeDrBrynMawr } from "@/content/projects/701-sturbridge-dr-bryn-mawr";
import { project as p8632ChapelRdNewHope } from "@/content/projects/8632-chapel-rd-new-hope";
import { project as p909NewBrunswickAvePhillipsburg } from "@/content/projects/909-new-brunswick-ave-phillipsburg";
import { project as aFramePipersville } from "@/content/projects/a-frame-pipersville";
import { project as basementCinemaBuildWarminster } from "@/content/projects/basement-cinema-build-warminster";
import { project as bathAndKitchenAllentown } from "@/content/projects/bath-and-kitchen-allentown";
import { project as beachHouseStrathmereMclaughlin } from "@/content/projects/beach-house-strathmere-mclaughlin";
import { project as billiardsRoomDoylestown } from "@/content/projects/billiards-room-doylestown";
import { project as brandShootNewtownFrostLn } from "@/content/projects/brand-shoot-newtown-frost-ln";
import { project as cabinetryNewHopeGlenEagles } from "@/content/projects/cabinetry-new-hope-glen-eagles";
import { project as corporateHeadshotsCranford } from "@/content/projects/corporate-headshots-cranford";
import { project as darkKitchenNewHopeRiverRd } from "@/content/projects/dark-kitchen-new-hope-river-rd";
import { project as flourtownKitchenTotalPro } from "@/content/projects/flourtown-kitchen-total-pro";
import { project as gemmiDeckAndPorchYardley } from "@/content/projects/gemmi-deck-and-porch-yardley";
import { project as holidayShowroomSusanTaylor } from "@/content/projects/holiday-showroom-susan-taylor";
import { project as homeCinemaAvMedford } from "@/content/projects/home-cinema-av-medford";
import { project as houseDoylestownThisal } from "@/content/projects/house-doylestown-thisal";
import { project as kitchenAndBathsDoylestownRidings } from "@/content/projects/kitchen-and-baths-doylestown-ridings";
import { project as kitchenRenovationWarrington } from "@/content/projects/kitchen-renovation-warrington";
import { project as modernHouseDoylestownArchitecture } from "@/content/projects/modern-house-doylestown-architecture";
import { project as oakKitchenChaddsFord } from "@/content/projects/oak-kitchen-chadds-ford";
import { project as shingleHouseMoorestownCvl } from "@/content/projects/shingle-house-moorestown-cvl";
import { project as wyndmoorBathroomsRolfSchroeder } from "@/content/projects/wyndmoor-bathrooms-rolf-schroeder";
import { project as yardleyAthleticComplex } from "@/content/projects/yardley-athletic-complex";

/**
 * Every project, newest first. Undated projects sort last rather than first —
 * an unknown date should not outrank a known one.
 *
 * Partly generated: scripts/generate-project-pages.mjs rewrites this file from
 * .hdphotohub/selections. Hand-written projects are listed first in that
 * script so regeneration can't drop them.
 */
export const projects: Project[] = [
  lakesideLowerLevelSpeakeasy,
  p2710RiverRdNewHope,
  p10BerkshireWayMilford,
  p1006BuckinghamWayYardley,
  p104AddisDrSouthampton,
  p110PineValleyRdDoylestown,
  p1102SpruceLnConshohocken,
  p1121DeerRunRdOttsville,
  p117NStateStNewtown,
  p12CraigRdNeshanicStation,
  p123CourtStNewtown,
  p12676thStAvalon,
  p14MeadowbrookCtNewHope,
  p166WOaklandAveDoylestown,
  p1740LenapeRdWestChester,
  p1901PennsylvaniaAveFortWashington,
  p2BurkeCirDoylestown,
  p2203AtlanticAveLongport,
  p261S22ndStPhiladelphia,
  p269GlenmoorRdGladwyne,
  p417CollegeAveHaverford,
  p42HarbourtonWoodsvilleRdPennington,
  p44BancroftMillsWilmington,
  p44854thAveAvalon,
  p480WhiteOakRdBlueBell,
  p5220LoveringDrDoylestown,
  p562BrownsvilleRdSinkingSpring,
  p6220SheaffLnFortWashington,
  p7PicnicGroveRdFrenchtown,
  p701SturbridgeDrBrynMawr,
  p8632ChapelRdNewHope,
  p909NewBrunswickAvePhillipsburg,
  aFramePipersville,
  basementCinemaBuildWarminster,
  bathAndKitchenAllentown,
  beachHouseStrathmereMclaughlin,
  billiardsRoomDoylestown,
  brandShootNewtownFrostLn,
  cabinetryNewHopeGlenEagles,
  corporateHeadshotsCranford,
  darkKitchenNewHopeRiverRd,
  flourtownKitchenTotalPro,
  gemmiDeckAndPorchYardley,
  holidayShowroomSusanTaylor,
  homeCinemaAvMedford,
  houseDoylestownThisal,
  kitchenAndBathsDoylestownRidings,
  kitchenRenovationWarrington,
  modernHouseDoylestownArchitecture,
  oakKitchenChaddsFord,
  shingleHouseMoorestownCvl,
  wyndmoorBathroomsRolfSchroeder,
  yardleyAthleticComplex,
].sort((a, b) => {
  const dateA = projectDate(a);
  const dateB = projectDate(b);
  if (dateA && dateB) return dateB.localeCompare(dateA);
  if (dateA) return -1;
  if (dateB) return 1;
  return a.title.localeCompare(b.title);
});

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Projects tagged with a portfolio category slug, for that category's page. */
export function projectsInIndustry(slug: string): Project[] {
  return projects.filter((project) => project.industries.includes(slug));
}
