import { Metadata } from "next";
import { MalaikaMatchFlow } from "@/components/match/malaika-match-flow";

export const metadata: Metadata = {
  title: "Instant Website & Marketing Cost Estimate, Kenya",
  description:
    "Answer a few quick questions and get an instant price estimate for your website, branding, SEO or marketing project in Kenya, with three options.",
  alternates: { canonical: "/match" },
};

export default function MatchPage() {
  return <MalaikaMatchFlow />;
}
