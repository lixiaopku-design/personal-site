import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 经历条目（教育 / 工作），Markdown 文件位于 src/content/experience/
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    // 职位 / 学位名称，如「高级前端工程师」「计算机科学与技术（本科）」
    title: z.string(),
    // 公司 / 学校名称
    org: z.string(),
    // 类型：work 工作经历 / education 教育经历
    kind: z.enum(['work', 'education']),
    // 起止时间，如 "2021.07"，结束写 "至今"
    start: z.string(),
    end: z.string(),
    location: z.string().optional(),
    // 一行摘要
    summary: z.string(),
    // 亮点列表
    highlights: z.array(z.string()).default([]),
    // 标签
    tags: z.array(z.string()).default([]),
  }),
});

// 摄影作品条目，Markdown 文件位于 src/content/photos/
const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
  schema: z.object({
    // 作品标题
    title: z.string(),
    // 拍摄日期，如 "2024.10"
    date: z.string(),
    // 拍摄地点
    location: z.string(),
    // 一句话说明
    description: z.string(),
    // 照片图片路径（放到 public/ 目录后填写，如 /photos/dsc-001.jpg），留空则显示占位卡片
    image: z.string().optional(),
  }),
});

// 法语学习笔记，Markdown 文件位于 src/content/french/
const french = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/french' }),
  schema: z.object({
    // 笔记标题
    title: z.string(),
    // 笔记日期，如 "2026.12"
    date: z.string(),
    // 难度等级：A1 / A2 / B1 等
    level: z.string(),
  }),
});

// 足迹地点条目，Markdown 文件位于 src/content/places/
// 正文可留空；经纬度数字可在 openstreetmap.org 地址栏 #map=缩放/纬度/经度 中查到
const places = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/places' }),
  schema: z.object({
    // 地点名称，如「上海 · 外滩」
    name: z.string(),
    // 纬度，如 31.2397
    lat: z.number(),
    // 经度，如 121.4998
    lng: z.number(),
    // 到访时间，如 "2023.10"
    date: z.string(),
    // 一句话备注
    note: z.string(),
  }),
});

// 水族笔记条目，Markdown 文件位于 src/content/aquarium/
const aquarium = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aquarium' }),
  schema: z.object({
    // 笔记标题
    title: z.string(),
    // 日期，如 "2026.12"
    date: z.string(),
    // 分类，如「水草」「灯鱼」「设备」
    category: z.string(),
    // 配图路径（放到 public/ 目录后填写，如 /uploads/xxx.jpg），可选
    image: z.string().optional(),
  }),
});

// 植物养护笔记条目，Markdown 文件位于 src/content/plants/
const plants = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/plants' }),
  schema: z.object({
    // 笔记标题
    title: z.string(),
    // 日期，如 "2026.12"
    date: z.string(),
    // 分类，如「观叶」「多肉」「水培」
    category: z.string(),
    // 配图路径，可选
    image: z.string().optional(),
  }),
});

export const collections = { experience, photos, french, places, aquarium, plants };
