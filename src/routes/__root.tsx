import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "The Saboteur Central Mod Hub";
// "/" on Vercel; "/saboteur-modding-site/" in the GitHub Pages build (static: no server-made manifest).
const BASE = import.meta.env.BASE_URL;
const STATIC_PAGES = BASE !== "/";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#111111" },
      {
        name: "description",
        content: "Mods, tools, and tutorials for The Saboteur.",
      },
    ],
    links: [
      { rel: "icon", type: "image/png", href: `${BASE}__grok/icon-180.png` },
      { rel: "stylesheet", href: appCss },
      ...(STATIC_PAGES ? [] : [{ rel: "manifest", href: "/__grok/manifest.webmanifest" }]),
      { rel: "apple-touch-icon", href: `${BASE}__grok/icon-180.png` },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
