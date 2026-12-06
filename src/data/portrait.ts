/** Public editorial copy: grounded in the owner's supplied portrait, not inferred chat history. */
export const portrait = {
  eyebrow: "PERSONAL OBSERVATORY / 个人观测站",
  title: "学习医学，构建工具，\n持续追问如何理解人。",
  introduction:
    "我是 Carry Lewis，一名医学生。我通过医学与神经科学理解生命，通过软件把问题变成可以探索的模型，也通过长跑、阅读与信仰思考人的限制、意志与意义。",
  invitation:
    "这里收集我的作品、问题和逐渐形成的判断。如果某个问题也让你停下来思考，希望我们有机会交流。",
  github: "https://github.com/CarryLewis",
};

export const inquiryThreads = [
  {
    id: "understanding",
    number: "01",
    label: "MEDICINE & MIND",
    title: "我们如何理解一个人？",
    description:
      "从细胞、电信号到意识与经验，医学让我追问机制，也提醒我：解释生命，需要在不同尺度之间来回看。",
    context: "从一个具体机制开始",
    link: {
      label: "心脏电传导与 ECG",
      href: "/research/computational-medicine/ecg-conduction/",
    },
    aboutHref: "/about/#medicine",
    tags: ["医学", "神经科学", "人的经验"],
  },
  {
    id: "making",
    number: "02",
    label: "TOOLS & JUDGMENT",
    title: "理解，怎样成为有用的创造？",
    description:
      "把一个想法写成程序，让抽象机制可以被操作。对我来说，构建也是检验理解、发现盲点的一种方法。",
    context: "看一个正在实践的回答",
    link: {
      label: "Labwise：证据与教师判断",
      href: "/projects/prototype/lab-report-assistant/",
    },
    aboutHref: "/about/#building",
    tags: ["人工智能", "软件", "知识系统"],
  },
  {
    id: "living",
    number: "03",
    label: "PRACTICE & MEANING",
    title: "面对限制与不确定性，如何生活？",
    description:
      "长跑、阅读和对基督教的思考，把我带向另一些问题：什么值得相信？怎样面对限制？什么值得长期投入？",
    context: "认识这些兴趣的联系",
    link: { label: "关于实践与信仰", href: "/about/#meaning" },
    aboutHref: "/about/#meaning",
    tags: ["长跑", "信仰", "哲学"],
  },
] as const;

export const featuredWork = [
  {
    slug: "ecg-simulator",
    number: "01",
    label: "COMPUTATIONAL MEDICINE",
    title: "让心脏的电活动，变得可以理解。",
    description:
      "把心脏电传导、三维解剖与十二导联 ECG 联系起来。通过操作模型，探索机制如何形成我们看到的信号。",
    availability: "源 2.0 已上线 · 可切换源 1.0",
    note: "用于学习与机制探索。",
    primaryLabel: "体验源 2.0",
  },
  {
    slug: "clinical-case-workspace",
    number: "02",
    label: "MEDICAL LEARNING",
    title: "把临床笔记，整理成有来源的学习记录。",
    description: "阅读原文，在段落旁记录想法，按需分析，再整理成带引用的学习文稿。查看 0.6.2 开发界面的设计与学习流程。",
    availability: "开发源码 0.6.2 · 阅读、推理与文稿",
    note: "公开展示仅用合成材料；AI 分析为交互测试模拟。",
    primaryLabel: "查看临床笔记平台",
  },
  {
    slug: "lab-report-assistant",
    number: "03",
    label: "AI & HUMAN JUDGMENT",
    title: "让 AI 辅助理解，把判断留给教师。",
    description:
      "从设定作业与评分标准，到导入 Word、核对原文建议，再确认并导出反馈。跟随五步评阅流程，查看工作台如何支持教师判断。",
    availability: "五步工作流与界面导览 · 本地教师试点",
    note: "界面导览使用虚构材料的历史测试截图。",
    primaryLabel: "查看 Labwise 工作流",
  },
  {
    slug: "personal-knowledge-bridge",
    number: "04",
    label: "NOTES & CONNECTIONS",
    title: "让新的阅读，回应过去的问题。",
    description: "Notion 留下自己的想法，印象笔记保留阅读材料，Obsidian 帮助沿着联系回看。跟随一条想法，了解记录、关联与再理解的过程。",
    availability: "工作流交互展示 · 单向同步已实现",
    note: "公开示例演示，不连接私人笔记。",
    primaryLabel: "探索记录与回看流程",
  },
] as const;

export const openingNote = {
  title: "在问题之间，建立自己的观测站",
  summary:
    "医学、构建、长跑与信仰，看似分散的兴趣，怎样成为理解世界的不同入口。",
  href: "/thinking/how-i-explore/",
  date: "2026-10-27",
  label: "开篇 · 个人思考",
};

import { translateValue, type Locale } from "@/i18n";
export function getPortraitCopy(locale: Locale) {
  return translateValue(locale, {
    portrait,
    inquiryThreads,
    featuredWork,
    openingNote,
  });
}

