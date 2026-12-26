import { SITE_URL } from "@/lib/business-info";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { AnalyticsEvents } from '@/components/AnalyticsEvents';
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SocialRail } from "@/components/SocialRail";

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

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        httpEquiv: "Content-Security-Policy",
        content:
          "default-src 'self' 'unsafe-inline' 'unsafe-eval' https: http: data: blob: ws: wss:; form-action 'self' https://formspree.io; connect-src 'self' https://formspree.io https://*.supabase.co https://*.lovable.app https://*.lovable.dev https://*.clarity.ms https://*.bing.com wss://*.supabase.co ws: wss:; img-src 'self' data: https: blob: https://*.clarity.ms;",
      },
      { title: "FMANAR — Custom Luxury Furniture Manufacturer" },
      { name: "description", content: "Custom furniture manufactured in China for luxury homes, villas, interior designers and procurement teams. Visit our showroom in Lecong, Foshan." },
      { name: "author", content: "Fmanar" },
      { property: "og:title", content: "FMANAR — Custom Luxury Furniture Manufacturer" },
      { property: "og:description", content: "Custom furniture manufactured in China for luxury homes, villas, interior designers and procurement teams. Visit our showroom in Lecong, Foshan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FMANAR — Custom Luxury Furniture Manufacturer" },
      { name: "twitter:description", content: "Custom furniture manufactured in China for luxury homes, villas, interior designers and procurement teams. Visit our showroom in Lecong, Foshan." },
      { property: "og:image", content: "https://www.fmanar.com/HOME/livingroom.jpg" },
      { name: "twitter:image", content: "https://www.fmanar.com/HOME/livingroom.jpg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap" },
    ],
    // 在这里直接通过 TanStack Router 配置 Head 脚本
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization",
          "@id": SITE_URL + "/#organization", name: "FMANAR", url: SITE_URL,
          logo: SITE_URL + "/favicon.png", email: "fmnhome2015@gmail.com",
          description: "Custom furniture manufacturing for luxury homes, interior designers and procurement teams.",
          location: { "@type": "Place", name: "FMANAR Showroom",
            address: { "@type": "PostalAddress", streetAddress: "Building A2, Shanghua Intelligent Manufacturing Industrial Park, Shanghua Avenue", addressLocality: "Lecong, Shunde, Foshan", addressRegion: "Guangdong", addressCountry: "CN" }
          }
        })
      },
      {
        type: "text/javascript",
        children: `
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "z0k9i7nxku");
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <SocialRail />
      <AnalyticsEvents />
    </QueryClientProvider>
  );
}
