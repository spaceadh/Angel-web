export type WorkArtwork = "cocktails" | "beads" | "digitally-sly" | "kumbusha";

export type CaseStudyCard = {
  icon: string;
  title: string;
  copy: string;
};

/** A screenshot or silent clip; `src` ending in .mp4 renders as a video. */
export type CaseStudyMedia = {
  src: string;
  alt: string;
  poster?: string;
  device: "desktop" | "phone";
  width: number;
  height: number;
  /** Short caption; falls back to `alt`. */
  caption?: string;
};

export type CaseStudyResult = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** Search-led page title, e.g. what was built and for whom; falls back to "<title> Case Study". */
  seoTitle?: string;
  description: string;
  art: WorkArtwork;
  hero: {
    pill: string;
    intro: string;
    tags: string;
  };
  challenge: {
    eyebrow: string;
    title: string;
    copy: string;
    keyPoints?: {
      eyebrow: string;
      title?: string;
      items: readonly string[];
    };
  };
  heroMedia: CaseStudyMedia;
  /** Highlights shown under the hero; `source` says where any figure came from. */
  results?: {
    items: readonly CaseStudyResult[];
    source?: string;
  };
  /** What runs automatically behind the scenes, in order. */
  automation?: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: readonly { label: string; title: string; copy: string }[];
    note?: string;
  };
  system?: {
    eyebrow: string;
    title: string;
    items: readonly CaseStudyCard[];
  };
  walkthrough?: {
    eyebrow: string;
    title: string;
    steps: readonly { title: string; copy: string; media: CaseStudyMedia }[];
  };
  gallery?: {
    eyebrow: string;
    title: string;
    items: readonly CaseStudyMedia[];
  };
  /** Slugs from content/services.ts. */
  services?: readonly string[];
  /** Slugs from content/industries.ts, listed with the services used. */
  industries?: readonly string[];
};
