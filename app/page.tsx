import Script from "next/script";
import { portfolioMarkup } from "../public/portfolio-markup.mjs";

export default function PortfolioPage() {
  return (
    <>
      <div id="app" dangerouslySetInnerHTML={{ __html: portfolioMarkup("tr", "dark") }} />
      <Script src="/portfolio-ui.js" type="module" strategy="afterInteractive" />
    </>
  );
}
