import react from "@vitejs/plugin-react";
import { invitation as i, title } from "./src/data/invitation.js";
import { readFileSync, existsSync } from "node:fs";
export default {
  plugins: [
    react(),
    {
      name: "invite-meta",
      transformIndexHtml(html) {
        return html
          .replaceAll("__TITLE__", title)
          .replace(
            "__IMAGE__",
            (process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "")).replace(/\/$/, "") +
              "/preview.webp",
          )
          .replace(
            "__DESCRIPTION__",
            i.events[0].dateDisplay + " · " + i.events[0].venue,
          );
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "preview.webp",
          source: readFileSync("src/assets/images/" + i.images.hero),
        });
      },
    },
  ],
  define: { __MUSIC__: JSON.stringify(existsSync("public" + i.music)) },
};
