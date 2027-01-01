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

// 兴趣爱好条目，Markdown 文件位于 src/content/hobbies/
const hobbies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hobbies' }),
  schema: z.object({
    // 图标 key，对应兴趣爱好页中的 SVG 图标，可选值见 hobbies.astro
    icon: z.enum(['camera', 'mountain', 'book', 'coffee', 'code', 'music']),
    // 卡片标题
    title: z.string(),
    // 卡片一句话描述
    description: z.string(),
    // 是否在首页「精选内容」中展示
    featured: z.boolean().default(false),
    // 卡片角标 / 分类
    category: z.string().optional(),
  }),
});

export const collections = { experience, hobbies };
