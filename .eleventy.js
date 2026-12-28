const { HtmlBasePlugin } = require("@11ty/eleventy");
const site = require("./src/_data/site.json");

const MONTHS = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addFilter("absoluteUrl", function (path, base) {
    const baseUrl = base || "https://nomadaligners.com";
    if (!path) return baseUrl;
    if (path.startsWith("http")) return path;
    return baseUrl.replace(/\/$/, "") + (path.startsWith("/") ? path : "/" + path);
  });

  eleventyConfig.addFilter("jsonify", function (value) {
    return JSON.stringify(value);
  });

  // WhatsApp link with a pre-filled message. Every WhatsApp CTA goes through here.
  eleventyConfig.addFilter("waLink", function (text) {
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text || site.whatsappDefaultText)}`;
  });

  // "2026-12-28" → "diciembre de 2026" / "December 2026"
  eleventyConfig.addFilter("monthYear", function (iso, lang) {
    const [year, month] = iso.split("-").map(Number);
    return lang === "en" ? `${MONTHS.en[month - 1]} ${year}` : `${MONTHS.es[month - 1]} de ${year}`;
  });

  // Plain text for JSON-LD: FAQ answers may contain inline HTML
  eleventyConfig.addFilter("plainText", function (value) {
    return String(value).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  });

  eleventyConfig.addCollection("sitemap", function (api) {
    return api
      .getAll()
      .filter((p) => p.url && p.url.endsWith("/") && !String(p.data.robots || "").includes("noindex"))
      .sort((a, b) => a.url.localeCompare(b.url));
  });

  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
