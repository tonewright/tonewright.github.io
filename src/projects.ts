import { readFileSync } from "node:fs";
import { icon } from "./icons.ts";
import { escape, shell, support, type Stamp } from "./site.ts";

export const groups = [
  ["Geometry & motion", [
    ["Tactile", "Grab, roll and tear fitted fabric in a real-time simulation."],
    ["Contour", "Edit meshes, transfer skin weights and deform surfaces."],
    ["Legato", "Simulate cloth and spring motion on animated skeletons."],
    ["Unison", "Match skeletons and retarget animation between rigs."],
    ["Inlay", "Edit GLB models while preserving vertex identity."],
  ]],
  ["Rendering & tools", [
    ["Scena", "Draw textured models with WebGL 2 and custom shaders."],
    ["Tessitura", "Read DDS textures, generate mipmaps and encode BC formats."],
    ["Baton", "Connect Blender extensions to Rust through typed mesh buffers."],
    ["Lumen", "Build interfaces with Tonewright’s theme and React controls."],
  ]],
  ["Files & formats", [
    ["Urtext", "Read Unreal Engine packages and assets directly from Rust."],
    ["Clef", "Trace the draws, key bindings and conditions of an XXMI mod."],
    ["Stave", "Read, edit and validate Overtone mod files."],
    ["Lexicon", "Parse keyboard shortcuts and texture names."],
  ]],
  ["Runtime & development", [
    ["Prelude", "Find and launch games on Windows and Linux with Proton."],
    ["Backline", "Manage Overtone deployments and coordinate launches."],
    ["Tacet", "Find gaps and overlaps in rules over whole numbers."],
    ["Metronome", "Check crate boundaries, size limits, licences and documentation."],
  ]],
] as const;

const github = "https://github.com/tonewright";
const revision = readFileSync(new URL("../tactile.rev", import.meta.url), "utf8").trim();
if (!/^[0-9a-f]{40}$/.test(revision)) throw Error("Invalid demo revision");

function feature(demo: boolean) {
  if (demo) return `<section class="feature">
    <div><p class="eyebrow eyebrow--gold">Interactive · Tactile</p>
    <h2>Knit Studio</h2><p>Pull on a stocking, roll the lace cuff or tear the knit. Try three fabrics on the same pair of legs.</p>
    <a class="btn btn--gold" href="demos/tactile/index.html">Try the demo ${icon("arrow")}</a>
    <a class="source" href="${github}/tactile/tree/${revision}">Source · GPL-3.0-or-later</a></div>
    <img alt="Roseraie embroidered lace stockings in Tactile" width="928" height="594" src="demos/tactile/stockings.png">
  </section>`;
  const lines = Array.from({ length: 28 }, (_, i) => {
    const y = 52 + i * 7.4;
    return `<path d="M-5 ${y} C 130 ${y - 10}, 146 ${320-i*9}, 260 ${170-i*3} S 412 ${i*11-82}, 565 ${y+8}" />`;
  });
  return `<section class="feature">
    <div><p class="eyebrow eyebrow--gold">Featured · Rust</p>
    <h2>Contour</h2><p>Move a surface, reshape a mesh or transfer skin weights between models. Explore the geometry behind Tonewright’s tools.</p>
    <a class="btn btn--gold" href="${github}/contour">Explore Contour ${icon("external")}</a></div>
    <svg viewBox="0 0 560 310" aria-hidden="true" fill="none" stroke="currentColor">${lines.join("")}</svg>
  </section>`;
}

export function projectsPage(stamp: Stamp, demo: boolean) {
  const title = "Open source projects";
  const description = "Libraries for working with 3D models, rendering, animation and file formats.";
  const list = groups.map(([name, projects], i) => `<section class="group" id="group-${i}">
    <h2>${escape(name)}</h2>
    <div>${projects.map(([project, summary]) => `<a href="${github}/${project.toLowerCase()}">
      <h3>${project} ${icon("external")}</h3><p>${escape(summary)}</p></a>`).join("")}</div></section>`).join("");
  const index = groups.map(([name], i) => `<a href="#group-${i}">${escape(name)}</a>`).join("");
  return shell({ file: "projects.html", body: "projects", title: title + " · Tonewright", description, at: "projects", styles: ["projects.css"] }, stamp,
    `<div class="wrap"><header class="intro"><h1>${title}</h1><p>${description}</p></header>
    ${feature(demo)}
    <div class="collection"><nav aria-label="Project categories"><p class="eyebrow">Browse by topic</p>${index}
    <a href="${github}">All on GitHub ${icon("external")}</a></nav><div>${list}</div></div>${support(stamp, "projects")}</div>`);
}
