import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MK Fencing & Gardening | Fencing & Garden Services in Pagham, West Sussex" },
      { name: "description", content: "Expert fencing installation, garden clearance, tree removal & more in Pagham. 19 five-star reviews. Call Matt on 07846 689457 for a free quote." },
      { name: "author", content: "MK Fencing & Gardening" },
      { property: "og:title", content: "MK Fencing & Gardening | Fencing & Garden Services in Pagham, West Sussex" },
      { property: "og:description", content: "Expert fencing installation, garden clearance, tree removal & more in Pagham. 19 five-star reviews. Call Matt on 07846 689457 for a free quote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "MK Fencing & Gardening | Fencing & Garden Services in Pagham, West Sussex" },
      { name: "twitter:description", content: "Expert fencing installation, garden clearance, tree removal & more in Pagham. 19 five-star reviews. Call Matt on 07846 689457 for a free quote." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0371c8e8-a056-4a27-8ec6-5910d35602ba/id-preview-01d2c3a1--922f01fb-33eb-4e5c-a13e-b358e30de76d.lovable.app-1778086388234.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0371c8e8-a056-4a27-8ec6-5910d35602ba/id-preview-01d2c3a1--922f01fb-33eb-4e5c-a13e-b358e30de76d.lovable.app-1778086388234.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "MK Fencing & Gardening",
          telephone: "+447846689457",
          email: "mkfencinggardening@hotmail.com",
          address: { "@type": "PostalAddress", addressLocality: "Pagham", addressRegion: "West Sussex", addressCountry: "GB" },
          areaServed: ["Pagham", "Bognor Regis", "Chichester", "Selsey", "West Sussex"],
          aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "19" },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
