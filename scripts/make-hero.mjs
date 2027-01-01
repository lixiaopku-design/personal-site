/**
 * make-hero.mjs — 亮度抠图：把黑底夜景照片转成透明背景 PNG
 *
 * 用法：node scripts/make-hero.mjs [输入图片] [输出 PNG]
 * 默认：public/hero-shenzhen.jpg → public/hero-shenzhen.png
 *
 * 原理：黑底照片的灯线是画面里唯一的高亮部分，以每个像素的
 * max(r,g,b) 作为亮度，映射为 alpha（黑 → 全透明，灯线 → 不透明），
 * RGB 通道做暖化和轻对比后写出 RGBA PNG，可直接放在任意浅色背景上。
 */
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const [, , srcArg, outArg] = process.argv;
const src = srcArg ?? 'public/hero-shenzhen.jpg';
const out = outArg ?? 'public/hero-shenzhen.png';

if (!existsSync(src)) {
  console.error(`找不到输入文件：${src}`);
  process.exit(1);
}

// 可调参数
const BLACK_FLOOR = 10; // 低于此亮度视为黑底
const ALPHA_GAIN = 1.2; // alpha 增益，越大灯线越实
const NOISE_KNEE = 24; // 软阈值：alpha 低于此值直接归零，压掉暗部噪点
const WARM = { r: 1.08, g: 1.02, b: 0.88 }; // 暖化系数（灯线偏暖金）
const CONTRAST_PIVOT = 150; // 对比度中心（往灯线亮度靠，暗部基本不动）
const CONTRAST_GAIN = 1.08;

const clamp = (v) => Math.min(255, Math.max(0, v));

const { data, info } = await sharp(src)
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

const rgba = Buffer.alloc(width * height * 4);

for (let i = 0, j = 0; i < data.length; i += channels, j += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const max = Math.max(r, g, b);

  // alpha：亮度抠图 + 噪点软阈值
  let alpha = (max - BLACK_FLOOR) * ALPHA_GAIN;
  alpha = clamp(alpha);
  if (alpha < NOISE_KNEE) alpha = 0;

  // 暖化 + 轻对比（仅对会显示出来的亮部有意义，暗部 alpha 已归零）
  const mix = (v, k) => {
    const warmed = v * k;
    return clamp((warmed - CONTRAST_PIVOT) * CONTRAST_GAIN + CONTRAST_PIVOT);
  };

  rgba[j] = mix(r, WARM.r);
  rgba[j + 1] = mix(g, WARM.g);
  rgba[j + 2] = mix(b, WARM.b);
  rgba[j + 3] = alpha;
}

await sharp(rgba, { raw: { width, height, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(out);

const outSize = (await import('node:fs')).statSync(out).size;
console.log(`完成：${out}（${width}x${height}，${(outSize / 1024).toFixed(0)} KB）`);
