import type { Metadata } from "next";
import { OurWorkPage as OurWorkContent } from "@/components/work/our-work-page";

export const metadata: Metadata = {
  title: "Web Design Portfolio & Case Studies, Kenya",
  description:
    "Our web design portfolio: websites, online shops, WhatsApp automation and web apps built for Kenyan businesses, with how each one works.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  return <OurWorkContent />;
}
