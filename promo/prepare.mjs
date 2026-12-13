import { copyFile, mkdir } from "node:fs/promises";
import sharp from "sharp";

await mkdir("assets", { recursive: true });
for (const name of ["ecotrak", "totvs", "certi", "santuu", "chooselife", "better-zap", "cuide-se"]) {
  await sharp("../src/assets/logos/" + name + ".png")
    .resize(320, 320).png().toFile("assets/" + name + ".png");
}
await copyFile("../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", "assets/geist.woff2");
await copyFile("../node_modules/@fontsource/caveat/files/caveat-latin-500-normal.woff2", "assets/caveat.woff2");
