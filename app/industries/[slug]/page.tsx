import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/services/service-page";
import { fillPrices } from "@/content/services";
import { getIndustry, industries } from "@/content/industries";
import { absoluteUrl, defaultOgImage } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  const url = absoluteUrl(`/industries/${industry.slug}`);
  const description = fillPrices(industry.description);
  return {
    title: industry.seoTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: industry.seoTitle,
      description,
      url,
      type: "website",
      images: [defaultOgImage],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();
  return <ServicePage service={industry} basePath="/industries" />;
}
