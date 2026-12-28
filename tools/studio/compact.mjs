// Release build only. Alpha stores highlight strength, not opacity, so filter all
// seven scalar channels independently before encoding the two smaller maps.
import { join } from "node:path";
import sharp from "sharp";

export async function compact(source, destination) {
  for (const kind of ["yarn", "knit"]) {
    const { data, info } = await sharp(join(source, kind + "-0.webp")).raw().toBuffer({ resolveWithObject: true });
    const { width, height, channels } = info;
    if (width !== 4096 || height !== 4096 || channels !== (kind === "yarn" ? 4 : 3))
      throw Error("Unexpected packed lace material");
    const half = Buffer.alloc(data.length / 4);
    let dst = 0;
    for (let y = 0; y < height; y += 2) {
      for (let x = 0; x < width; x += 2) {
        const a = (y * width + x) * channels;
        const b = a + width * channels;
        for (let i = a, j = b; i < a + channels; i++, j++) {
          half[dst++] = Math.round((data[i] + data[i + channels] + data[j] + data[j + channels]) / 4);
        }
      }
    }
    const raw = { width: width / 2, height: height / 2, channels };
    const file = join(destination, kind + "-small.webp");
    await sharp(half, { raw }).webp({ lossless: true, effort: 4 }).toFile(file);
    if (!(await sharp(file).raw().toBuffer()).equals(half)) throw Error("Mismatch in " + file);
  }
}
