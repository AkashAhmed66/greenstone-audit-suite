import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-[120px] leading-none text-forest-deep">404</p>
        <h2 className="mt-2 font-display text-2xl text-forest-deep">Page not found</h2>
        <p className="mt-3 text-sm text-foreground/70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex items-center rounded-full bg-forest-deep px-6 py-3 text-sm font-medium text-cream hover:bg-forest transition-colors"
        >
          Back home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NBM International — Audit, Certification & Sustainability" },
      {
        name: "description",
        content:
          "NBM International Ltd. is an independent ESG audit, certification, sustainability reporting and training partner across South & Southeast Asia.",
      },
      { name: "author", content: "NBM International Ltd." },
      { property: "og:title", content: "NBM International — Audit, Certification & Sustainability" },
      {
        property: "og:description",
        content:
          "Independent assurance in the ESG domain — audit, certification, reporting and training that drive positive impact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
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
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
