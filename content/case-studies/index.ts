import { beadsWorldAfrica } from "./beads-world-africa";
import { digitallySly } from "./digitally-sly";
import { kumbusha } from "./kumbusha";
import { neighborhoodCocktails } from "./neighborhood-cocktails";

export type {
  CaseStudy,
  CaseStudyCard,
  CaseStudyMedia,
  CaseStudyResult,
  WorkArtwork,
} from "./types";

export const caseStudies = [
  neighborhoodCocktails,
  beadsWorldAfrica,
  kumbusha,
  digitallySly,
] as const;

export function getCaseStudy(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
