// Print one blog post as JSON (used to build its Word download).
// Usage: node scripts/export-blog-json.mjs <slug> > post.json
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const slug = process.argv[2];
const dir = path.resolve("src/data/blogPosts");

for (const file of readdirSync(dir)) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  const post = Object.values(mod).find((p) => p?.slug === slug);
  if (post) {
    process.stdout.write(JSON.stringify(post, null, 1));
    process.exit(0);
  }
}
console.error(`No post with slug ${slug}`);
process.exit(1);
