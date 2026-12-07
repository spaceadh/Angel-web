import type { Metadata } from "next";
import { WhyMalaikaPage as WhyMalaikaContent } from "@/components/why-malaika/why-malaika-page";

export const metadata: Metadata = {
  title: "Why Malaika Studios",
  description:
    "Why Nairobi businesses choose Malaika Studios: one team for brand, website, WhatsApp automation and growth, joined up and measurable.",
  alternates: { canonical: "/what-we-do/why-malaika" },
};

export default function WhyMalaikaPage() {
  return <WhyMalaikaContent />;
}
