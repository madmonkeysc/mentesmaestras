import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "@/AppRoutes";
import { PRERENDER_ROUTES, buildStaticHeadHtml } from "@/data/seoMetadata";

export { PRERENDER_ROUTES };

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
  const headHtml = buildStaticHeadHtml(url);
  return { html, headHtml };
}
