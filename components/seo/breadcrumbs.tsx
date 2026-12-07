import Link from "next/link";

export type Crumb = { name: string; href: string };

/**
 * Visible breadcrumb trail. The last item is the current page and isn't a
 * link. Pages emit their own BreadcrumbList JSON-LD with the same items.
 */
export function Breadcrumbs({
  items,
  className,
}: {
  items: readonly Crumb[];
  className?: string;
}) {
  return (
    <nav
      className={`breadcrumbs${className ? ` ${className}` : ""}`}
      aria-label="Breadcrumb"
    >
      <ol>
        {items.map((item, index) => (
          <li key={item.href}>
            {index < items.length - 1 ? (
              <Link href={item.href}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** BreadcrumbList JSON-LD for the same items. */
export function breadcrumbSchema(items: readonly Crumb[], origin: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.href, origin).toString(),
    })),
  };
}
