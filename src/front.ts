import { readdirSync } from "node:fs";
import { join } from "node:path";
import { type Guide, page } from "./guides.ts";
import { icon } from "./icons.ts";
import { download, escape, GUIDES_PAGE, shell, SITE, type Stamp } from "./site.ts";

const SHOWN = [
  { file: "shots/win-shorekeeper.webp", name: "Shorekeeper – Faerie Court", tint: "121, 134, 219" },
  { file: "shots/win-augusta.webp", name: "Augusta – Soul Eater", tint: "190, 60, 80" },
  { file: "shots/win-aemeath.webp", name: "Aemeath – Starlight Fox", tint: "196, 122, 190" },
  { file: "shots/win-luuk.webp", name: "Luuk Herssen – Jackal", tint: "96, 86, 170" },
];
const SAID = "Drop in a mod. Timbre reads what it draws, files it under her and shows it on her. Overtone draws it in the game, and keeps it working through updates that leave her model alone.";
const GOLD = new Set(["her.", "game,"]);
const TURN = "shots/turn";


const SIZES = "(min-width: 1120px) 1072px, calc(100vw - 32px)";
const set = (file: string, width: number) => `srcset="${file.replace(".webp", "-1120.webp")} 1120w, ${file} ${width}w" sizes="${SIZES}"`;
const credit = (name: string) => `<b>${name}</b> by Ceeji, in Timbre`;
const ticked = (items: string[]) => items.map((t) => `<li>${icon("check")}${t}</li>`).join("");

/** The site's front page: the download, Timbre showing mods, the Library, a mod in the game, a character the scroll
 * turns, what else Timbre does and each product's claims. */
export function indexPage(guides: Guide[], s: Stamp): string {
  const frames = readdirSync(join(SITE, TURN)).filter((f) => /^t\d{2}\.webp$/.test(f)).length;
  const releases = `https://github.com/${s.repo}/releases`;
  const wwmi = guides.some((g) => g.name === "FROM-WWMI") ? page("FROM-WWMI") : GUIDES_PAGE;
  const bars = SHOWN.map((x, i) => `<button type="button" aria-label="${x.name}" data-src="${x.file}" data-srcset="${x.file.replace(".webp", "-1120.webp")} 1120w, ${x.file} 2240w" data-tint="${x.tint}" data-alt="Timbre showing the mod page of ${x.name}, by Ceeji" data-credit="${credit(x.name).replaceAll('"', "&quot;")}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("");
  const words = SAID.split(" ").map((w) => `<span${GOLD.has(w) ? ' class="gold"' : ""}>${w}</span>`).join(" ");
  const main = `  <section class="hero wrap">
    <h1 class="rise">Every mod you own,<br>on the right character.</h1>
    <p class="lead rise" style="--i:1">Timbre sorts, previews and switches your mods. Overtone draws them in the game.</p>
    <div class="go rise" style="--i:2"><a class="btn btn--gold btn--big" href="${download(s)}">${icon("download")}Download for Windows</a><a class="btn btn--quiet" href="${GUIDES_PAGE}">Read the guides${icon("arrow")}</a></div>
    <small class="rise" style="--i:3">Free · Windows 10 and 11 · Timbre installs Overtone and keeps both current</small>
    <div class="shot rise" style="--i:4" id="shot">
      <div class="tilt"><div class="window" id="window"><img src="${SHOWN[0].file}" ${set(SHOWN[0].file, 2240)} alt="Timbre showing the mod page of ${SHOWN[0].name}, by Ceeji" width="2240" height="1400" fetchpriority="high"></div></div>
      <div class="credit"><span id="credit">${credit(SHOWN[0].name)}</span><div class="bars" id="bars">${bars}</div></div>
    </div>
  </section>

  <section class="say wrap"><p id="say">${words}</p></section>

  <section class="lib wrap">
    <div class="lib__head">
      <div><p class="eyebrow eyebrow--gold rise">Library</p><h2 class="rise" style="--i:1">Every character, and what she wears.</h2></div>
      <p class="rise" style="--i:2">Drop a mod's folder or archive on Timbre. It reads what each mod draws and files it under the right character, whatever the folder is called.</p>
    </div>
    <div class="lib__shot rise"><img src="shots/library.webp" ${set("shots/library.webp", 2400)} alt="Timbre's Library: every character with the mod she wears" loading="lazy" width="2400" height="1250"></div>
  </section>

  <section class="game wrap">
    <div class="game__head">
      <div><p class="eyebrow eyebrow--gold rise">In the game</p><h2 class="rise" style="--i:1">Then she wears it in the game.</h2></div>
      <p class="rise" style="--i:2">Overtone draws your mods in game on DirectX 12, as you chose them in Timbre. Change one while you play and the game shows it a moment later.</p>
    </div>
    <figure class="game__shot rise" id="game"><div class="game__frame"><img src="shots/game-augusta.webp" ${set("shots/game-augusta.webp", 2000)} alt="Augusta in Soul Eater by Ceeji, with her scythe, on the steps at night, in game" loading="lazy" width="2000" height="837"></div><figcaption><b>Augusta – Soul Eater</b> by Ceeji, in game with Overtone</figcaption></figure>
  </section>

  <section class="turn" id="turn" data-frames="${frames}" data-path="${TURN}/t">
    <div class="turn__stage"><div class="turn__in wrap">
      <div>
        <div class="turn__words">
          <div class="turn__line on"><h2>See it on her before you play.</h2><p>Every outfit, in Timbre's model view.</p></div>
          <div class="turn__line"><h2>Turn her around.</h2><p>Drag to turn, scroll to zoom, click a piece to hide it.</p></div>
          <div class="turn__line"><h2>As the game draws it.</h2><p>Her switches set as they are in game.</p></div>
        </div>
        <div class="turn__steps"><i class="on"></i><i></i><i></i></div>
        <p class="turn__cap"><b>Shorekeeper – Faerie Court</b> by Ceeji</p>
      </div>
      <div class="turn__fig"><img src="${TURN}/t00.webp" alt="Shorekeeper in Faerie Court, in Timbre's model view" width="606" height="1160" loading="lazy"></div>
    </div></div>
  </section>

  <section class="more wrap">
    <h2 class="rise">Everything a mod can do, <span>in words you already use.</span></h2>
    <div class="tiles">
      <div class="tile tile--wide rise">
        <div><h3>Paint on her, not on a texture.</h3><p>Tattoos, freckles, recolours and repairs, in layers you see in game as you work.</p></div>
        <div class="pic"><img src="shots/paint.webp" ${set("shots/paint.webp", 2400)} alt="Timbre's Paint page: brush tools, layers and Shorekeeper in Faerie Court by Ceeji" loading="lazy" width="2400" height="1250"></div>
      </div>
      <div class="tile tile--half tile--fit rise">
        <h3>Every switch, named.</h3><p>A mod's toggles listed with their keys. Flip them in Timbre, the overlay or the game.</p>
        <div class="pic"><img src="shots/crop-variants.webp" alt="A mod's variants with their keys" loading="lazy" width="790" height="416"></div>
      </div>
      <div class="tile tile--half tile--fit rise" style="--i:1">
        <h3>Model, folder, Blender, update.</h3><p>One page per mod, with its author, its link and the one click that brings its update.</p>
        <div class="pic"><img src="shots/crop-actions.webp" alt="A mod page's actions" loading="lazy" width="790" height="184"></div>
      </div>
      <div class="tile tile--third rise"><h3>Loadouts</h3><p>Save who wears what. Switch the set from Timbre, the overlay or one key.</p><div class="keys"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd></div></div>
      <div class="tile tile--third rise" style="--i:1"><h3>DirectX 12</h3><p>Overtone draws your mods on DirectX 12, and switches them from its overlay.</p><div class="keys"><span class="big">12</span></div></div>
      <div class="tile tile--third rise" style="--i:2"><h3>Coming from WWMI?</h3><p>Add the mods you wear to Timbre. They work as they are.</p><div class="keys"><a class="btn btn--small" href="${wwmi}">What changes${icon("arrow")}</a></div></div>
    </div>
  </section>

  <section class="two wrap">
    <div class="rise"><p class="eyebrow">In the game</p><h3>Overtone</h3><p class="says">Draws what you chose, and keeps drawing it through game updates.</p><ul>${ticked(["Draws your mods on DirectX 12", "Switches from the overlay, or the mod's own keys", "Keeps mods working through updates that leave a model alone"])}</ul></div>
    <div class="rise" style="--i:1"><p class="eyebrow">On your desktop</p><h3>Timbre</h3><p class="says">Where you find, try on and choose. Overtone works without it.</p><ul>${ticked(["Sorts your mods by character", "Shows each outfit on its character before you play", "Installs Overtone and keeps it up to date"])}</ul></div>
  </section>

  <section class="end wrap"><div class="end__card rise">
    <img class="end__bg" src="shots/game-hsin-rover.webp" ${set("shots/game-hsin-rover.webp", 2000)} alt="" loading="lazy" width="2000" height="837">
    <div>
      <img class="mark" src="mark.svg" alt="" width="60" height="60">
      <h2>Your mods, worn right.</h2>
      <p>Overtone and Timbre are free and will stay free.</p>
      <p class="support">No paid version, no paywall. Donations are optional.<a href="${escape(s.kofi)}">Support on Ko-fi</a></p>
      <div class="go"><a class="btn btn--gold btn--big" href="${download(s)}">${icon("download")}Download for Windows</a><a class="btn btn--quiet" href="${releases}">All releases${icon("arrow")}</a></div>
      <small>Hsin and Rover, in game</small>
    </div>
  </div></section>`;
  return shell({ body: "front", styles: ["front.css"], scripts: ["front.js"], file: "index.html", title: "Tonewright: Overtone & Timbre", description: "Timbre sorts, previews and switches your mods; Overtone draws them in the game." }, s, main);
}
