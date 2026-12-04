import { readFileSync } from "node:fs";
import { visit } from "unist-util-visit";

const sizes = JSON.parse(readFileSync(new URL("../data/media-sizes.json", import.meta.url), "utf8"));

/** Lazy-load body images and give them intrinsic sizes to avoid layout shift. */
export default function rehypeImg() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "img") return;
      const p = node.properties;
      p.loading = "lazy";
      p.decoding = "async";
      const s = sizes[p.src];
      if (s && !p.width) [p.width, p.height] = s;
    });
  };
}
