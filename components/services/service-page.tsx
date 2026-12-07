import Link from "next/link";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { fillPrices, services, type Service } from "@/content/services";
import { industries } from "@/content/industries";
import { Breadcrumbs, breadcrumbSchema } from "@/components/seo/breadcrumbs";
import { getCaseStudy } from "@/content/case-studies";
import { HomeFooter } from "@/components/home/home-footer";
import { HomeNavigation } from "@/components/home/home-navigation";
import {
  TrackedWhatsappLink,
  MatchLink,
} from "@/components/analytics/tracked-links";
import { JsonLd } from "@/components/seo/json-ld";
import {
  OFFERINGS,
  extractPriceNumber,
  getPricingConfigs,
} from "@/lib/pricing";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl, site } from "@/lib/site";
import styles from "./service-page.module.css";

/** Where a related slug lives: a service or an industry page. */
function relatedLink(slug: string) {
  const service = services.find((other) => other.slug === slug);
  if (service) return { ...service, href: `/services/${slug}` };
  const industry = industries.find((other) => other.slug === slug);
  return industry ? { ...industry, href: `/industries/${slug}` } : null;
}

export function ServicePage({
  service,
  basePath = "/services",
}: {
  service: Service;
  /** "/services" or "/industries". */
  basePath?: "/services" | "/industries";
}) {
  const path = `${basePath}/${service.slug}`;
  const serviceUrl = absoluteUrl(path);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "What we do", href: "/what-we-do" },
    { name: service.title, href: path },
  ];
  const placement = `${basePath === "/industries" ? "industry" : "service"}_${service.slug}`;
  const pricing = service.pricing.map((key) => ({
    offering: OFFERINGS.find((offering) => offering.key === key)!,
    configs: getPricingConfigs(key, "starter"),
  }));
  const lowPrices = pricing
    .map(({ configs }) => Number(extractPriceNumber(configs[0].price)))
    .filter(Boolean);
  const caseStudies = service.caseStudies.flatMap(
    (slug) => getCaseStudy(slug) ?? [],
  );
  const faqs = service.faqs.map(([question, answer]) => ({
    question,
    answer: fillPrices(answer),
  }));
  const otherServices = service.related
    ? service.related.flatMap((slug) => relatedLink(slug) ?? [])
    : services
        .filter(({ slug }) => slug !== service.slug)
        .map((other) => ({ ...other, href: `/services/${other.slug}` }));
  // Guides written for this service first, then the newest posts, so every
  // service page links into the blog (and passes it authority).
  const allPosts = getAllPosts();
  const guides = [
    ...allPosts.filter((post) => post.service === service.slug),
    ...allPosts.filter((post) => post.service !== service.slug),
  ].slice(0, 3);

  return (
    <div className={styles.page}>
      <HomeNavigation />
      <main>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                name: service.title,
                serviceType: service.heading,
                description: fillPrices(service.description),
                url: serviceUrl,
                provider: { "@id": `${site.url}/#organization` },
                areaServed: site.serviceAreas,
                ...(lowPrices.length
                  ? {
                      offers: {
                        "@type": "AggregateOffer",
                        priceCurrency: "USD",
                        lowPrice: Math.min(...lowPrices),
                        url: absoluteUrl("/pricing"),
                      },
                    }
                  : {}),
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
              breadcrumbSchema(crumbs, site.url),
            ],
          }}
        />
        <section className={styles.hero}>
          <div className={styles.container}>
            <Breadcrumbs items={crumbs} />
            <h1>
              <span className={styles.kicker}>{service.heading}</span>
              {service.hero}
            </h1>
            <p className={styles.lede}>{service.introduction}</p>
            <MatchLink placement={placement} className={styles.cta}>
              Calculate Scope &amp; Pricing →
            </MatchLink>
          </div>
        </section>
        <section className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p>What this gives you</p>
            <h2>A stronger next step for the business.</h2>
            <p className={styles.body}>{service.audience}</p>
          </div>
          <ul className={styles.outcomes}>
            {service.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </section>
        <section className={styles.processBand}>
          <div className={`${styles.container} ${styles.process}`}>
            <div>
              <p>How we approach it</p>
              <h2>Work with a reason behind it.</h2>
            </div>
            <ol>
              {service.process.map(([title, copy], index) => (
                <li key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p>What it costs</p>
            <h2>
              {pricing.length
                ? "Starting prices, in the open."
                : "Priced to the project."}
            </h2>
          </div>
          {pricing.length ? (
            pricing.map(({ offering, configs }) => (
              <div className={styles.priceGroup} key={offering.key}>
                <h3>{offering.fullLabel}</h3>
                <ul className={styles.prices}>
                  {configs.map((config) => (
                    <li key={config.name}>
                      <span>{config.name}</span>
                      <strong>
                        {config.price}
                        {config.unit ? ` ${config.unit}` : ""}
                      </strong>
                      <p>
                        {config.items.join(" · ")} · {config.delivery}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  className={styles.textLink}
                  href={`/pricing#section-${offering.key}`}
                >
                  See every {offering.label.toLowerCase()} package{" "}
                  <FaArrowRight />
                </Link>
              </div>
            ))
          ) : (
            <p className={styles.body}>
              {faqs.find(({ question }) => question.includes("cost"))?.answer}{" "}
              <TrackedWhatsappLink
                className={styles.textLink}
                placement={`service_${service.slug}_pricing`}
              >
                <FaWhatsapp /> Ask for a quote on WhatsApp
              </TrackedWhatsappLink>
            </p>
          )}
        </section>
        {caseStudies.length > 0 && (
          <section className={styles.workBand}>
            <div className={`${styles.container} ${styles.section}`}>
              <div className={styles.sectionHead}>
                <p>Work like this</p>
                <h2>Businesses we have done it for.</h2>
              </div>
              <ul className={styles.work}>
                {caseStudies.map((caseStudy) => (
                  <li key={caseStudy.slug}>
                    <Link href={`/our-work/work/${caseStudy.slug}`}>
                      <h3>{caseStudy.title}</h3>
                      <p>{caseStudy.description}</p>
                      <span>
                        Read the case study <FaArrowRight />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {guides.length > 0 && (
          <section className={`${styles.container} ${styles.section}`}>
            <div className={styles.sectionHead}>
              <p>Guides</p>
              <h2>Read before you spend.</h2>
            </div>
            <ul className={styles.work}>
              {guides.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span>
                      Read the guide <FaArrowRight />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p>Questions</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className={styles.faqs}>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={`${styles.container} ${styles.related}`}>
          <p>Part of the Malaika system</p>
          <h2>Every good piece works better when it connects to the rest.</h2>
          <ul className={styles.otherServices}>
            {otherServices.map((other) => (
              <li key={other.slug}>
                <Link href={other.href}>
                  {other.heading} <FaArrowRight />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/what-we-do">
                See how Malaika builds a connected digital presence{" "}
                <FaArrowRight />
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
