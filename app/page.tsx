import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

// Re-render every 15 minutes so newly scheduled guides show on the homepage.
export const revalidate = 900;

export const metadata: Metadata = {
  title: { absolute: "Web Design Company in Nairobi, Kenya | Malaika Studios" },
  description:
    "Web design company in Nairobi, Kenya. We build mobile-first websites and online shops, plus WhatsApp automation, branding and SEO. From USD 250.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
