// Hold every guide to guides/README.md. On GitHub each fault is an annotation on its file in the pull request.
import { sources } from "../src/library.ts";

const { guides, wrong } = await sources();
for (const { file, says } of wrong) console.log(process.env.GITHUB_ACTIONS ? `::error file=${file}::${file} ${says}` : `${file} ${says}`);
if (wrong.length) {
  console.log("The rules are in guides/README.md, and how to translate a guide in CONTRIBUTING.md.");
  process.exit(1);
}
console.log(`Checked ${guides.length} guides.`);
