import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://useless-blog.netlify.app/",
    title: "役に立たないブログ",
    description: "役に立たないことを書くブログ。",
    author: "トモヒロ", // 英語なら "Tomohiro"
    profile: "https://useless-blog.netlify.app/",
    ogImage: "default-og.jpg",
    lang: "ja",
    timezone: "Asia/Tokyo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});