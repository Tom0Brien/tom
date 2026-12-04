import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeImg from "./src/lib/rehype-img.mjs";

export default defineConfig({
  site: "https://tomobrien.vercel.app",
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeImg],
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
