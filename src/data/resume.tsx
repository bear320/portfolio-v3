import { Icons } from "@/components/icons";

export const DATA = {
  name: "熊伯祥",
  initials: "DV",
  url: "https://oliver-xiong-portfolio.vercel.app/",
  location: "Taichung, Taiwan 🇹🇼",
  locationLink: "https://www.google.com/maps/place/taichung",
  description:
    "從翻譯產業跨界成為前端工程師，致力於打造擁有優秀使用者體驗與美感的網站與應用程式，熱愛技術 💻 與設計 🎨 的完美結合！",
  summary:
    "作為一位充滿熱忱的前端工程師，我擅長將設計理念化為生動的網頁✨，並用 UI/UX 思維打磨每個互動細節，讓使用者體驗更加出色💡！對新技術充滿熱情的我，持續關注國際新趨勢🌍，不斷拓展技術視野，期待在每次突破中持續成長！🚀",
  avatarUrl: "/avatar.webp",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "Vite",
    "Vitest",
    "Vue",
    "Nuxt",
    "Vue Router",
    "Pinia",
    "React",
    "Next",
    "React Router",
    "Redux",
    "Zustand",
    "React Query",
    "Sass",
    "Tailwind CSS",
    "Axios",
    "GSAP",
    "Zod",
    "i18n",
    "Node.js",
    "Express",
    "MongoDB",
    "Mongoose",
    "RESTful API",
    "Socket.IO",
    "Git",
    "Docker",
    "Figma",
  ],
  navbar: [
    // { href: "/", icon: Icons.home, label: "Home" },
    // { href: "/blog", icon: Icons.blog, label: "Blog" },
    {
      href: "https://drive.google.com/file/d/1rlC4dUzS7jXXA0C0Ll0ZLtPQPUNzb5dN/view?usp=drive_link",
      icon: Icons.resume,
      label: "履歷",
    },
  ],
  contact: {
    email: "aaabear320@gmail.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/bear320",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/%E7%86%8A%E4%BC%AF%E7%A5%A5/",
        icon: Icons.linkedin,

        navbar: true,
      },
      Medium: {
        name: "Medium",
        url: "https://medium.com/@aaabear320",
        icon: Icons.medium,

        navbar: true,
      },
    },
  },
  work: [
    {
      company: "奧圖數位互動科技有限公司 / 脈動心聯股份有限公司 (關係企業)",
      href: "https://www.auto-aiot.com/",
      badges: [],
      location: "Taichung, Taiwan",
      title: "前端工程師 Frontend Developer (Vue.js)",
      logoUrl: "/autoaiot.svg",
      start: "Apr 2023",
      end: "Oct 2025",
      description:
        "運用技能：JavaScript、TypeScript、Vue3、Nuxt3、React、Tailwind CSS、Sass。<br/>工作內容：前端頁面搭建、既有網站維護、串接 API、程式碼重構、後台與操作系統開發、互動遊戲開發、技術文件撰寫、前端技術研究、SEO 設置。<br/>參與專案：這嘉最好玩（嘉義商圈旅遊網站）、台灣戲曲中心（觀眾服務網、洗手間看板系統）、技職大玩JOB（官網維護、後台系統開發、互動遊戲開發與重構）、可口可樂互動專案（闖關與抽獎系統開發）、三軍總醫院運動醫學中心（智慧戰情室分析系統開發）、台灣國際人工智慧暨物聯網展（互動遊戲開發）、公司內部專案（官網重構與 SEO 設置、場域監控系統開發）。",
    },
    {
      company: "ProLINK International Translation Service Limited",
      href: "https://prolinktranslation.com/index.php?lang=zho",
      badges: [],
      location: "Taichung, Taiwan",
      title: "項目協調員 Project Coordinator",
      logoUrl: "/prolink.svg",
      start: "Dec 2021",
      end: "Apr 2022",
      description:
        "運用工具：Photoshop、Illustrator、InDesign。<br/>工作內容：文件翻譯（中、英、德文）、編輯、排版、校對、謄寫、文案寫作。<br/>參與專案：在職家庭津貼辦事處（外語計畫簡介及宣傳海報）、香港衛生署衛生防衛中心（疫苗接種外語宣傳影片）、香港品牌刊物（聯繫．香港2021-22）。",
    },
  ],
  education: [
    {
      school: "緯育 TibaMe",
      href: "https://www.tibame.com/goodjob/frontend/location/JungliCenter",
      degree: "前端工程師專業技術養成班中壢第79期",
      logoUrl: "/TibaMe.svg",
      start: "Aug 2022",
      end: "Jan 2023",
    },
    {
      school: "國立高雄科技大學",
      href: "https://ifad.nkust.edu.tw/",
      degree: "應用德語系",
      logoUrl: "NKUST.svg",
      start: "Sep 2016",
      end: "Jun 2020",
    },
    {
      school: "國立中科實驗高級中學",
      href: "https://www.nehs.tc.edu.tw/",
      degree: "普通科",
      logoUrl: "/NEHS@CTSP.svg",
      start: "Sep 2013",
      end: "Jun 2016",
    },
  ],
  projects: [
    {
      title: "這嘉最好玩 - 嘉義商圈旅遊網站",
      href: "https://explorechiayi.com/",
      dates: "Aug 2025 - Oct 2025",
      description:
        "為方便不同語言的旅客規劃嘉義行程，網站以中、英、日、韓四種語言介紹森林鐵道與茶文化兩條主題路線，讓旅客在同一處查詢沿途店家與優惠、報名活動。",
      technologies: ["TypeScript", "Vue 3", "Vite", "Vue Router", "Tailwind CSS", "TanStack Query", "Axios", "VeeValidate", "GSAP"],
      links: [
        {
          type: "網站連結",
          href: "https://explorechiayi.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/explorechiayi.jpg",
      video: "",
    },
    {
      title: "兆達精密有限公司 - 官方網站",
      href: "https://www.jawdar.com.tw/about/",
      dates: "Aug 2025 - Sep 2025",
      description:
        "國內外客戶在詢價前需要確認零件是否符合用途，兆達精密的中英文官網依類別與用途整理零件和型錄，讓客戶找到所需產品後，加入清單並一次送出詢價需求。",
      technologies: ["Astro", "React", "TypeScript", "Tailwind CSS", "Nanostores", "Embla Carousel", "Astro SEO"],
      links: [
        {
          type: "網站連結",
          href: "https://www.jawdar.com.tw/about/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/jawdar-about-nav.jpg",
      video: "",
    },
    {
      title: "臺灣戲曲中心 - 觀眾服務網",
      href: "https://audienceservice.ncfta.gov.tw/",
      dates: "Oct 2024 - May 2025",
      description:
        "為方便觀眾在場館內查詢資訊，服務網整合場館位置、服務資訊與洗手間使用狀況，並支援雙語瀏覽與文字大小調整，讓觀眾用手機就能掌握排隊情形。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vue Router",
        "Vue I18n",
        "Vue 3 Carousel",
        "Pinia",
        "Axios",
        "Socket.IO",
        "TanStack Query",
        "Sass",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://audienceservice.ncfta.gov.tw/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "專案說明",
          href: "https://auto-aiot.com/cases/posts/theatre-center-1",
          icon: <Icons.document className="size-3" />,
        },
      ],
      image: "",
      video: "/audience-service.mp4",
    },
    {
      title: "臺灣戲曲中心 - 洗手間看板系統",
      href: "",
      dates: "Oct 2024 - May 2025",
      description:
        "觀眾在尋找洗手間時，也需要知道是否要排隊或有無障礙設施可用，場館看板因此將各樓層的位置、即時排隊情形與設施使用狀況集中呈現，方便觀眾選擇。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vue Router",
        "Vue I18n",
        "Vue 3 Carousel",
        "Pinia",
        "Axios",
        "Socket.IO",
        "TanStack Query",
        "Sass",
      ],
      links: [
        {
          type: "專案說明",
          href: "https://auto-aiot.com/cases/posts/theatre-center-2",
          icon: <Icons.document className="size-3" />,
        },
      ],
      image: "",
      video: "/restroom-kanban.mp4",
    },
    {
      title: "算你好命 - 商圈活動互動遊戲",
      href: "https://destiny-decoded.netlify.app/",
      dates: "Oct 2024",
      description:
        "為讓彰化打石巷商圈活動提供線上互動體驗，專案開發了塔羅主題網頁遊戲，開發時間約一週，參加者可透過遊戲查看當日運勢。",
      technologies: [
        "Typescript",
        "Vite",
        "React",
        "React Router",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://destiny-decoded.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "活動貼文",
          href: "https://www.facebook.com/share/p/17XgukdHtf/",
          icon: <Icons.newspaper className="size-3" />,
        },
      ],
      image: "/destiny-decoded.svg",
      video: "",
    },
    {
      title: "三軍總醫院運動醫學中心 - 智慧戰情室",
      href: "",
      dates: "Apr 2024 - Oct 2024",
      description:
        "為方便醫療人員掌握復健現場狀況，系統將病患報到、復健狀況與設備使用情形整合到同一畫面，讓醫療人員集中查看資訊、遠端操作設備，並將即時復健影像投放至指定螢幕。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vue Router",
        "Pinia",
        "Socket.IO",
        "Axios",
        "Naive UI",
        "Sass",
      ],
      links: [
        {
          type: "專案說明",
          href: "https://auto-aiot.com/cases/posts/tsgh-1",
          icon: <Icons.document className="size-3" />,
        },
        {
          type: "新聞報導",
          href: "https://www.cna.com.tw/news/ahel/202412170295.aspx",
          icon: <Icons.newspaper className="size-3" />,
        },
      ],
      image: "/war-room.webp",
      video: "",
    },
    {
      title: "奧圖數位互動科技有限公司 - 官方網站",
      href: "https://auto-aiot.com/",
      dates: "Jan 2024 - Feb 2024",
      description:
        "為讓有合作需求的客戶了解奧圖數位的開發服務，專案建置了支援手機與電腦瀏覽的官網，集中呈現展覽互動裝置、場館觀眾服務系統等服務與實際案例。",
      technologies: [
        "Typescript",
        "Vue",
        "Nuxt",
        "Nuxt Content",
        "Nuxt Image",
        "Next Icon",
        "Nuxt SEO",
        "VueUse",
        "Pinia",
        "Vitest",
        "AOS",
        "Swiper",
        "Sass",
        "Google Analytics",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://auto-aiot.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/autoaiot.mp4",
    },
    {
      title: "脈動心聯股份有限公司 - 官方網站",
      href: "https://www.mindnodeair.com/",
      dates: "Oct 2023 - Dec 2023",
      description:
        "為讓活動主辦方了解展覽可採用的設備與服務，專案改版脈動心聯官網，重新整理數位展覽規劃與設備租賃等資訊，方便訪客查閱電視牆、數位看板和集中管理播放內容的方式。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vite Plugin SSR",
        "Vue 3 Carousel",
        "Particles",
        "Sass",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://www.mindnodeair.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/mindnodeair.mp4",
    },
    {
      title: "技職大玩JOB - 梅克獅養成遊戲",
      href: "https://www.twmakers.com.tw/web/game/game_mex.jsp#gameInId",
      dates: "2023 - 2024",
      description:
        "梅克獅以養成獅子、換裝與任務引導玩家認識不同職業，改版延續這個玩法，更新介面並新增職業、獅子角色與圖鑑；遊戲曾累計 2,423 位玩家參與。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vue Router",
        "VueUse",
        "Pinia",
        "Axios",
        "Sass",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://www.twmakers.com.tw/web/game/game_mex.jsp#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "專案說明",
          href: "https://auto-aiot.com/cases/posts/twmakers",
          icon: <Icons.document className="size-3" />,
        },
      ],
      image: "",
      video: "/maker-lion.mp4",
    },
    {
      title: "技職大玩JOB - 互動體驗遊戲",
      href: "https://www.twmakers.com.tw/web/game/game.jsp#gameId",
      dates: "2023 - 2024",
      description:
        "為讓玩家透過互動體驗不同的職業主題，專案推出六款涵蓋益智、闖關與經營的遊戲，上線後合計遊玩超過 9,500 次。",
      technologies: [
        "Typescript",
        "Vite",
        "React",
        "Vue",
        "Vue Router",
        "VueUse",
        "Pinia",
        "Axios",
        "Sass",
      ],
      links: [
        {
          type: "經營大亨",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g13#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "魔法寶石大冒險",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g14#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "快門冒險",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g15#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "夢畫奇緣",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g16#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "菜鳥出任務",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g17#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "自給自足大挑戰",
          href: "https://www.twmakers.com.tw/web/game/game_in.jsp?game_id=g18#gameInId",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/twmakers-games.webp",
      video: "",
    },
    {
      title: "技職大玩JOB - 後台管理系統",
      href: "",
      dates: "2023 - 2024",
      description:
        "網站管理人員需要追蹤流量、編輯電子報與維護遊戲內容，後台將這些工作集中到同一套系統，讓管理人員能在查看流量圖表的同一處更新梅克獅遊戲的公告與背景。",
      technologies: [
        "Typescript",
        "Vite",
        "Vue",
        "Vue Router",
        "Pinia",
        "Axios",
        "ECharts",
        "Vue Quill",
        "Naive UI",
        "Sass",
      ],
      links: [],
      image: "",
      video: "/twmakers-admin.mp4",
    },
    {
      title: "KOALA+ - 團體專題",
      hidden: true,
      href: "https://tibamef2e.com/cgd103/g1/",
      dates: "November 2022 - January 2023",
      description:
        "本專案為參與前端培訓課程期間的團體專題，並首次擔任團隊組長角色。前端採用 Vue 作為開發框架，後端使用 PHP 搭配 MySQL。團隊成員各自負責專案中特定頁面的設計與開發，並撰寫對應的 API 以與資料庫互動。專案期間首次導入 Git 進行版本控制，並透過 GitHub 進行協作與代碼管理。初期團隊對 Git 操作尚不熟悉，過程中遇到多次合併與操作問題，最終透過協作與學習逐步建立開發流程，順利完成專案。",
      technologies: [
        "JavaScript",
        "Vue",
        "Vue Router",
        "Vuex",
        "Chart.js",
        "View UI",
        "Sass",
        "PHP",
        "MySQL",
      ],
      links: [
        {
          type: "網站連結",
          href: "https://tibamef2e.com/cgd103/g1/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "程式碼",
          href: "https://github.com/bear320/KOALA_PLUS",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "網站介紹",
          href: "https://drive.google.com/drive/folders/1fEmgaFUQs50ahVwBlitKgMuD3DcOfTMX?usp=sharing",
          icon: <Icons.document className="size-3" />,
        },
      ],
      image: "",
      video: "/koala+.mp4",
    },
    {
      title: "GERCERY 德式選物店 - 個人專題",
      hidden: true,
      href: "https://bear320.github.io/GERCERY/",
      dates: "October 2022 - November 2022",
      description:
        "這個網站是於完成 HTML、CSS 與 JavaScript 基礎課程後所製作的第一個完整專案，同時作為前端培訓課程中的個人期末專題。專案內容涵蓋網站架構規劃、設計規範制定、Wireframe 與 Mockup 製作，以及網站開發等完整流程，均由本人獨立完成。在實作過程中，累積了大量實務經驗，並於結業成果發表中獲得「最佳網站」第三名及「介面設計」第三名的獎項肯定。",
      technologies: ["HTML", "CSS", "JavaScript", "Owl Carousel", "Slick"],
      links: [
        {
          type: "網站連結",
          href: "https://bear320.github.io/GERCERY/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "程式碼",
          href: "https://github.com/bear320/GERCERY",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "網站介紹",
          href: "https://drive.google.com/file/d/1cGeferRUBEvxP8xri7ax7BIVxopqiKow/view?usp=sharing",
          icon: <Icons.document className="size-3" />,
        },
      ],
      image: "",
      video: "/gercery.mp4",
    },
  ].filter((project) => !project.hidden),
  techSharing: [
    {
      title: "前端開發筆記：View Transition",
      dates: "Apr 5th, 2025",
      location: "Taichung, Taiwan",
      description:
        "介紹 View Transition API——一項優化 DOM 狀態變更與頁面切換視覺效果的嶄新技術。文章比較此技術與過往常見動畫手法的差異，並示範其在單頁應用 (SPA) 與多頁應用 (MPA) 中的實際應用，適合關注使用者體驗與前端互動設計的開發者參考。",
      image: "/medium.svg",
      links: [
        {
          title: "文章連結",
          icon: <Icons.medium className="h-4 w-4" />,
          href: "https://medium.com/@aaabear320/前端開發筆記-view-transition-a7be10665cd0",
        },
      ],
    },
    {
      title: "前端開發筆記：網站無障礙規範",
      dates: "Mar 30th, 2025",
      location: "Taichung, Taiwan",
      description:
        "針對《網站無障礙規範》進行條文解讀與實務應用整理，協助開發者聚焦於通過網站無障礙認證所需的關鍵實作。文章整合相關技術重點與範例，亦可作為專案開發或團隊導入無障礙設計時的參考資料。",
      image: "/medium.svg",
      links: [
        {
          title: "文章連結",
          icon: <Icons.medium className="h-4 w-4" />,
          href: "https://medium.com/@aaabear320/前端開發筆記-網站無障礙規範-9be7e0abc765",
        },
      ],
    },
    {
      title: "前端開發筆記：Scroll-driven Animations",
      dates: "Dec 14th, 2023",
      location: "Taichung, Taiwan",
      description:
        "介紹 CSS Scroll-driven Animation 技術，說明其在無需 JavaScript 介入的情況下如何實作滾動觸發動畫。文章針對技術原理、適用場景與語法結構進行系統性說明，並輔以實例展示。此篇文章於 Medium 獲得逾 2,100 次瀏覽與 120 次拍手，亦曾用作公司內部技術分享教材。",
      image: "/medium.svg",
      links: [
        {
          title: "文章連結",
          icon: <Icons.medium className="h-4 w-4" />,
          href: "https://medium.com/@aaabear320/前端開發筆記-scroll-driven-animations-8b68242ad300",
        },
      ],
    },
    {
      title: "Learn Vitest from scratch",
      dates: "Dec 13th, 2023",
      location: "Taichung, Taiwan",
      description:
        "一份從零開始學習 Vitest 的簡報教材，內容涵蓋安裝與設定流程、核心功能講解，以及撰寫測試案例的實務範例，適合用於團隊培訓或新手入門測試開發。",
      image: "/gamma.webp",
      links: [
        {
          title: "簡報連結",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://gamma.app/docs/Learn-Vitest-from-scratch-wbw6v94shjbj5s3",
        },
      ],
    },
    {
      title:
        "前端開發筆記：Firebase + Github Actions 自動部署＆Github Actions Secrets",
      dates: "Jun 25th, 2023",
      location: "Taichung, Taiwan",
      description:
        "分享使用 Firebase 與 GitHub Actions 進行前端專案自動部署的流程與實務經驗，並詳細說明如何透過 GitHub Actions Secrets 管理部署過程中的敏感資訊。文章內容包含設定步驟與安全性考量，適合對部署自動化有需求的前端開發者參考。",
      image: "/medium.svg",
      links: [
        {
          title: "文章連結",
          icon: <Icons.medium className="h-4 w-4" />,
          href: "https://medium.com/@aaabear320/前端開發筆記-firebase-github-actions-自動部署-github-actions-secrets-e25543ee3f2",
        },
      ],
    },
  ],
} as const;
