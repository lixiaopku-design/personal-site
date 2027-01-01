/**
 * make-banner.mjs — 把相机原图压缩成全宽横幅用的网页尺寸图片
 *
 * 用法：node scripts/make-banner.mjs [输入] [输出]
 * 默认：public/hero-nile.jpg → public/hero-nile.jpg（原地覆盖，先写临时文件再替换）
 *
 * 处理：缩放到宽 2000px → 轻微提饱和暖度 → JPEG 编码，
 * 质量从 82 逐级降到 60 直到文件 ≤ 400KB。
 */
import sharp from 'sharp';
import { existsSync, renameSync, statSync } from 'node:fs';

const [, , srcArg, outArg] = process.argv;
const src = srcArg ?? 'public/hero-nile.jpg';
const out = outArg ?? src;
const MAX_BYTES = 400 * 1024;

if (!existsSync(src)) {
  console.error(`找不到输入文件：${src}`);
  process.exit(1);
}

const tmp = `${out}.tmp`;
let chosen = null;

for (const quality of [82, 76, 70, 64, 60]) {
  await sharp(src)
    .resize({ width: 2000, withoutEnlargement: true })
    .modulate({ saturation: 1.05, brightness: 1.01 }) // 轻微提暖，贴近胶片原调
    .jpeg({ quality, mozjpeg: true })
    .toFile(tmp);

  const size = statSync(tmp).size;
  console.log(`quality=${quality} → ${(size / 1024).toFixed(0)} KB`);
  if (size <= MAX_BYTES) {
    chosen = { quality, size };
    break;
  }
}

if (!chosen) {
  console.error('即使 quality=60 仍超过 400KB，请降低目标宽度');
  process.exit(1);
}

renameSync(tmp, out);
const meta = await sharp(out).metadata();
console.log(
  `完成：${out}（${meta.width}x${meta.height}，quality=${chosen.quality}，${(chosen.size / 1024).toFixed(0)} KB）`,
);
