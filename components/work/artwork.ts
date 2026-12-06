import cocktails from "@/assets/neighbourhood-cocktails/neighbourhood-landing-page.webp";
import beads from "@/assets/beads-world/beads-world-africa-logo.png";
import digitallySly from "@/assets/digitally-sly/digitaly-sly-logo.png";
import kumbusha from "@/assets/kumbusha/kumbusha-card.webp";
import type { WorkArtwork } from "@/content/case-studies";

export const workArtwork: Record<WorkArtwork, typeof cocktails> = {
  cocktails,
  beads,
  "digitally-sly": digitallySly,
  kumbusha,
};
