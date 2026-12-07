import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = "src/assets/images";
const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
    const { name } = path.parse(file);
    const info = await sharp(path.join(dir, file))
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(dir, `${name}.webp`));
    console.log(`${name}.webp  ${info.width}x${info.height}`);
}
