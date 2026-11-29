import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import LabwiseArticle from "./LabwiseArticle";
import type { Locale } from "@/i18n";

/** Build-time reuse of our reviewed HTML; no remote or user-supplied markup. */
export default function LabwiseProject({ locale = "zh" }: { locale?: Locale }) {
  const html = readFileSync(join(process.cwd(), `public/labwise/index${locale === "en" ? ".en" : ""}.html`), "utf8");
  const main = html.match(/<main class="shell">([\s\S]*?)<\/main>/)?.[1];
  const dialog = html.match(/<dialog\b[\s\S]*?<\/dialog>/)?.[0];
  const originalCss = html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  if (!main || !dialog || !originalCss) throw new Error("Labwise project dossier structure is missing");
  const markup = `<div class="shell">${main.replace(/<footer>[\s\S]*?<\/footer>/, "")}</div>${dialog}`
    .replace(/\b(src|data-image)="assets\//g, '$1="/labwise/assets/')
    .replace(/href="demo\//g, 'href="/labwise/demo/')
    .replace(/href="index\.en\.html"/g, 'href="/en/projects/prototype/lab-report-assistant/"')
    .replace(/href="index\.html"/g, 'href="/projects/prototype/lab-report-assistant/"');
  if (/<script\b|\bon\w+\s*=/i.test(markup)) throw new Error("Executable markup is not allowed in the project body");

  // Scope every selector so the original design cannot style the site navigation.
  const styles = postcss.parse(originalCss);
  styles.walkRules((rule) => {
    rule.selectors = rule.selectors.map((selector) =>
      [":root", "html", "body"].includes(selector)
        ? ".labwise-article"
        : `.labwise-article ${selector}`,
    );
  });
  const css = styles.toString() + "\n.labwise-article{display:block;width:100%;min-width:0}.labwise-article ul{list-style:disc}.labwise-article .hero{padding-top:40px}";
  return <LabwiseArticle markup={markup} css={css} locale={locale} />;
}

