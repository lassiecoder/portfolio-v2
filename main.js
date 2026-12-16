/* =========================================================
   Content — all sourced from Priyanka Sharma's resume
   ========================================================= */

const HOME_TITLE = document.title; // set in index.html (SEO title)

const PROJECTS = [
  {
    slug: "rn-build-doctor",
    title: "RN Build Doctor — Find the Real Build Error",
    kind: "NPM Package",
    filter: ["oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["NPM Package", "CLI", "React Native"],
    summary:
      "An open-source CLI that finds the real reason a React Native or Expo build, release, or startup failed. Pipe in a Gradle, Xcode, CocoaPods, Metro, or device log and it reports the primary error, the log lines that prove it, and the next steps — offline, with no guessing.",
    highlights: [
      "40 evidence-based checks across Android/Gradle, iOS/Xcode, CocoaPods, Metro, Expo and runtime logs",
      "Reads build logs, adb logcat and iOS crash reports — one command: npx rn-build-doctor",
      "Says “no supported diagnosis” instead of guessing; every finding has a confidence level and evidence",
      "Runs offline, never reads .env values, and redacts reports before they're shared",
      "Tested against real React Native 0.86/0.87 apps, Expo SDK 57, Xcode 26 and an Android emulator",
    ],
    role: "Author & Maintainer",
    stack: "TypeScript, Node.js, Zod, Vitest",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lassiecoder/rn-build-doctor",
      },
      {
        label: "View on npm",
        href: "https://www.npmjs.com/package/rn-build-doctor",
        primary: true,
      },
    ],
    preview: {
      slides: [
        {
          xl: "assets/rn-build-doctor-xl-01.webp",
          sm: "assets/rn-build-doctor-sm-01.webp",
          alt: "RN Build Doctor: find the real reason your React Native build failed, npx rn-build-doctor",
        },
        {
          xl: "assets/rn-build-doctor-xl-02.webp",
          sm: "assets/rn-build-doctor-sm-02.webp",
          alt: "Terminal: a failing Android build piped into rn-build-doctor reports a library that needs minSdk 26, with evidence and next steps",
        },
        {
          xl: "assets/rn-build-doctor-xl-03.webp",
          sm: "assets/rn-build-doctor-sm-03.webp",
          alt: "Terminal: adb logcat piped into rn-build-doctor reports that the app couldn't reach Metro to load its JavaScript bundle",
        },
      ],
    },
    accent: "#34d399",
  },
  {
    slug: "socialaize",
    title: "Socialaize — AI Social Media Management",
    kind: "Web App",
    filter: ["web"],
    badges: ["Real Project"],
    tags: ["Web App", "B2B & Subscription SaaS"],
    summary:
      "Socialaize is a B2B, subscription SaaS web application for managing social media with AI: teams connect their accounts, publish across platforms from one place, automate cross-posting with workflows, and let AI test video variations to find what performs.",
    highlights: [
      "Dashboard with connected accounts, posts, views and engagement at a glance",
      "Create once, publish everywhere — media library, Google Drive import, hashtag suggestions sized per platform",
      "Video trials: AI makes versions of a video, runs them as Instagram trial reels and posts the winner",
      "Workflow builder (e.g. Pinterest → AI caption rewrite → Instagram) with AI-recommended steps",
      "Teams, billing and subscription plans for B2B customers",
      "My work: refactored social authentication — OAuth integrations, sign-up/sign-in flows and push notification handling",
    ],
    role: "SDE2 at Zataverse",
    stack: "React",
    links: [
      {
        label: "Visit Website",
        href: "https://socialaize.com/",
        primary: true,
      },
    ],
    preview: {
      slides: [
        {
          xl: "assets/socialaize-xl-01.webp",
          sm: "assets/socialaize-sm-01.webp",
          alt: "Socialaize dashboard: connected accounts, posts, views and engagement, with recent posts, notifications and workflow executions",
        },
        {
          xl: "assets/socialaize-xl-02.webp",
          sm: "assets/socialaize-sm-02.webp",
          alt: "Socialaize: create a new post with media, caption and suggested hashtags for an Instagram account",
        },
        {
          xl: "assets/socialaize-xl-03.webp",
          sm: "assets/socialaize-sm-03.webp",
          alt: "Socialaize video trials: AI makes versions of a video and tests them as Instagram trial reels",
        },
        {
          xl: "assets/socialaize-xl-04.webp",
          sm: "assets/socialaize-sm-04.webp",
          alt: "Socialaize workflow editor: when a Pinterest post is created, publish it to Instagram, with an AI caption rewrite recommendation",
        },
      ],
    },
    accent: "#2a8a8f",
  },
  {
    slug: "staryo",
    title: "Staryo — Private Chats & Star Payments",
    kind: "Web App",
    filter: ["web"],
    badges: ["Real Project"],
    tags: ["Web App", "B2B & Subscription SaaS"],
    summary:
      "Staryo is a B2B, subscription SaaS web application for real, human connection: people find someone who catches their eye, start a private conversation, and send stars, an in-app currency bought through a wallet, to show appreciation.",
    highlights: [
      "Landing experience built around private chats, profiles, stars and a safe space",
      "Messages inbox with online / offline / unread filters, typing indicators and star gifts in the thread",
      "Notifications for stars, messages and profile stars, with quick Say thanks and Reply actions",
      "Wallet with star balance, buy / send stars and a full activity history",
      "My work: resolved production issues — UI inconsistencies, stability and customer-reported usability bottlenecks",
    ],
    role: "SDE2 at Zataverse",
    stack: "Astro",
    links: [
      {
        label: "Visit Website",
        href: "https://staryo.com/",
        primary: true,
      },
    ],
    preview: {
      slides: [
        {
          xl: "assets/staryo-xl-01.webp",
          sm: "assets/staryo-sm-01.webp",
          alt: "Staryo landing page: Real, Human Connection, with a private conversation preview",
        },
        {
          xl: "assets/staryo-xl-02.webp",
          sm: "assets/staryo-sm-02.webp",
          alt: "Staryo: why Staryo, with tabs for private chats, your profile, stars and safe space",
        },
        {
          xl: "assets/staryo-xl-03.webp",
          sm: "assets/staryo-sm-03.webp",
          alt: "Staryo messages: conversation list with filters and a private chat with a star gift",
        },
        {
          xl: "assets/staryo-xl-04.webp",
          sm: "assets/staryo-sm-04.webp",
          alt: "Staryo notifications: stars received, new messages and profile stars",
        },
        {
          xl: "assets/staryo-xl-05.webp",
          sm: "assets/staryo-sm-05.webp",
          alt: "Staryo wallet: star balance, buy and send stars, and activity history",
        },
      ],
    },
    accent: "#6d4fd8",
  },
  {
    slug: "edufund",
    title: "EduFund — Mutual Funds SIP",
    kind: "Mobile App",
    filter: ["mobile"],
    badges: ["Real Project"],
    tags: ["Mobile App", "EduFund"],
    summary:
      "EduFund, India's leading education-investment app, helps parents save for their children's education and stay ahead of rising education costs.",
    highlights: [
      "KYC verification for Indian and US investment accounts",
      "Secure access via facial recognition and fingerprint scanning",
      "Push notifications that increased new-user activity by 47%",
      "Firebase analytics for age-based targeted marketing",
      "Fastlane-powered build and deployment workflows",
    ],
    role: "Product Engineer",
    stack: "React Native, Firebase, Fastlane",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.educationfund.edufund&hl=en_IN",
        primary: true,
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/edufund-mutual-funds-sip/id1538432722",
      },
    ],
    mock: "phones",
    preview: {
      xl: "assets/edu-xl.webp",
      sm: "assets/edu-sm.webp",
      alt: "EduFund app screens: investing for your child's future, top mutual funds, education cost calculator and secure transactions",
    },
    accent: "#4f46e5",
    screen: "#f5f6ff",
  },
  {
    slug: "edufund-web",
    title: "EduFund — Education Planning Website",
    kind: "Web App",
    filter: ["web"],
    badges: ["Real Project"],
    tags: ["Web App", "EduFund"],
    summary:
      "EduFund's website, where parents plan and invest for their children's education: education investments, education loans, counsellor sessions and study-abroad planning in one place. I worked on it as a Product Engineer at EduFund, building it with React.js.",
    highlights: [
      "Built with React.js as part of the EduFund product team",
      "Entry points for investments, education loans, counsellors and immigration by investment",
      "Education cost planning that shows what college will cost in the years ahead",
      "Responsive layouts for parents browsing on desktop and mobile",
      "Also built a white-label web solution for ICICI, a major banking partner, using Next.js",
    ],
    role: "Product Engineer",
    stack: "React.js",
    links: [
      {
        label: "Visit Website",
        href: "https://www.edufund.in/",
        primary: true,
      },
    ],
    preview: {
      slides: [
        {
          xl: "assets/edufund-web-xl-01.webp",
          sm: "assets/edufund-web-sm-01.webp",
          alt: "EduFund website: India's #1 platform to help you plan for your child's education",
        },
        {
          xl: "assets/edufund-web-xl-02.webp",
          sm: "assets/edufund-web-sm-02.webp",
          alt: "EduFund website: investments, loans, counsellors and immigration by investment",
        },
      ],
    },
    accent: "#1e1b6e",
  },
  {
    slug: "adecco",
    title: "Adecco — Job Placement App",
    kind: "Mobile App",
    filter: ["mobile"],
    badges: ["Real Project"],
    tags: ["Mobile App", "The Adecco Group"],
    summary:
      "The Adecco mobile app transforms job placement with accuracy, speed and thorough evaluation — linking over 700,000 people to top-tier global opportunities every day.",
    highlights: [
      "White-label onboarding solution deployable across multiple client brands",
      "Enhanced candidate, associate and client sign-in / sign-up screens",
      "eKYC flow refactor that shortened onboarding and reduced support queries",
      "Fastlane + GitOps release automation — 60% faster releases",
    ],
    role: "SDE1",
    stack: "React Native, Fastlane, GitHub Actions, GitOps",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.adecco.app20&hl=en_IN&gl=US",
        primary: true,
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/adecco/id1518950579",
      },
    ],
    mock: "phones",
    preview: {
      // Paired by content: desktop 01 / mobile 02 = App Store, desktop 02 / mobile 01 = Play Store
      slides: [
        {
          xl: "assets/adecco-xl-01.webp",
          sm: "assets/adecco-sm-02.webp",
          alt: "Adecco India on the App Store: sign-in, dashboard and attendance screens",
        },
        {
          xl: "assets/adecco-xl-02.webp",
          sm: "assets/adecco-sm-01.webp",
          alt: "Adecco India on Google Play: 4.5 rating, 100K+ downloads and app screenshots",
        },
      ],
    },
    accent: "#dc2626",
    screen: "#fff6f6",
  },
  {
    slug: "traya",
    title: "Traya — Hair Assessment App",
    kind: "Mobile App",
    filter: ["mobile", "oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["Mobile App", "React Native"],
    summary:
      "A React Native app that walks a user through a signup, an 11-question hair-loss assessment, and a generated report and plan with a mini product checkout.",
    highlights: [
      "Multi-step signup and onboarding flow",
      "11-question guided assessment with progress tracking",
      "Generated personalized report and treatment plan",
      "Mini product checkout at the end of the journey",
    ],
    role: "Design & Development",
    stack: "React Native, TypeScript",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lassiecoder/traya-hair-test",
      },
      {
        label: "Live Demo",
        href: "https://drive.google.com/file/d/1j-KcXs2jb15fY4aYW2V4i94gbZzSV5JK/view",
        primary: true,
      },
    ],
    mock: "phones",
    preview: {
      xl: "assets/traya-xl.webp",
      sm: "assets/traya-sm.webp",
      alt: "Traya app screens: product plan, diagnosis, hair health result and age question",
    },
    accent: "#3f6b4a",
    screen: "#f6f3ee",
  },
  {
    slug: "wayk",
    title: "Wayk — The Alarm You Can't Snooze",
    kind: "Mobile App",
    filter: ["mobile", "oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["Mobile App", "React Native"],
    summary:
      "An alarm app that doesn't let you snooze your way back to sleep. Pick a wake time and a “mission” you must complete before the alarm stops — push-ups, a math problem, photographing your made bed — and Wayk builds a personalized morning plan around it.",
    highlights: [
      "Mission-gated alarms: push-ups, math problems, photo check-ins",
      "Personalized morning plan built around your wake time",
      "Designed for reliability — the alarm only stops when the mission is done",
    ],
    role: "Design & Development",
    stack: "React Native, TypeScript",
    links: [
      { label: "View Code", href: "https://github.com/lassiecoder/wayk" },
      {
        label: "Live Demo",
        href: "https://drive.google.com/file/d/1R4oCvM3MKR30JF7ktZXXKV7O_MWrVMCn/view",
        primary: true,
      },
    ],
    mock: "alarm",
    preview: {
      xl: "assets/wayk-xl.webp",
      sm: "assets/wayk-sm.webp",
      alt: "Wayk app screens: morning energy chart, one alarm one mission, wake-up time picker and push-up mission setup",
    },
    accent: "#f59e0b",
    screen: "#141414",
  },
  {
    slug: "enterprise-dashboard",
    title: "Enterprise Dashboard",
    kind: "Web App",
    filter: ["web", "oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["Web App", "Next.js 16"],
    summary:
      "A modern, feature-rich enterprise dashboard built with Next.js 16, React 19, TypeScript and Tailwind CSS — comprehensive business analytics, eCommerce management and data visualization with dark and light themes.",
    highlights: [
      "Business analytics and eCommerce management modules",
      "Data visualization with charts and KPI cards",
      "Dark / light theme support",
      "Built on the latest Next.js 16 + React 19 stack",
    ],
    role: "Design & Development",
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lassiecoder/enterprise-dashboard",
      },
      {
        label: "Live Preview",
        href: "https://enterprise-dashboard-eqmx3xdse-lassiecoders-projects.vercel.app/",
        primary: true,
      },
    ],
    mock: "dash",
    preview: {
      // Paired by actual size: enterprise-sm-* are 2256×1128 (desktop), enterprise-xl-* are 686×514 (mobile)
      slides: [
        {
          xl: "assets/enterprise-sm-01.webp",
          sm: "assets/enterprise-xl-01.webp",
          alt: "Enterprise Dashboard: eCommerce analytics with revenue, projections and top products",
        },
        {
          xl: "assets/enterprise-sm-02.webp",
          sm: "assets/enterprise-xl-03.webp",
          alt: "Enterprise Dashboard: business overview with revenue, active users and recent activity",
        },
        {
          xl: "assets/enterprise-sm-03.webp",
          sm: "assets/enterprise-xl-02.webp",
          alt: "Enterprise Dashboard: order list with status, dates and pagination",
        },
      ],
    },
    accent: "#4b5563",
  },
  {
    slug: "gathr",
    title: "Gathr — Events & RSVPs",
    kind: "Web App",
    filter: ["web", "oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["Web App", "React", "Express"],
    summary:
      "A full-stack events app: browse, create and RSVP to events, with a waitlist that promotes people automatically and live updates for every viewer. I built both sides: the React frontend and the Express + TypeScript backend (REST API, validation, RSVP and waitlist rules, a live-update feed and calendar export), and deployed it on Render as a single service.",
    highlights: [
      "Backend built by me: Express 5 + TypeScript REST API with Zod validation, deployed on Render",
      "RSVP with optimistic updates, plus a first-come waitlist that auto-promotes when a spot opens",
      "Live counts for every viewer over Server-Sent Events, with no third-party service",
      "Add to Google Calendar, Outlook, or download a standards-compliant .ics file",
      "Shareable URL filters, search, pagination, and empty, error and loading states",
      "50 tests across the API and frontend (Vitest, Supertest, Testing Library)",
    ],
    role: "Full-stack: Frontend, Backend & Deployment",
    stack: "React 19, TypeScript, TanStack Query, Express 5, Zod, Render",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lassiecoder/gathr",
      },
      {
        label: "Live Preview",
        href: "https://gathr-lgoo.onrender.com/",
        primary: true,
      },
    ],
    preview: {
      slides: [
        {
          xl: "assets/gathr-xl-01.webp",
          sm: "assets/gathr-sm-01.webp",
          alt: "Gathr: upcoming events grid with category filters, dates and how many people are going",
        },
        {
          xl: "assets/gathr-xl-02.webp",
          sm: "assets/gathr-sm-02.webp",
          alt: "Gathr: event detail with a live capacity bar and RSVP panel",
        },
        {
          xl: "assets/gathr-xl-03.webp",
          sm: "assets/gathr-sm-03.webp",
          alt: "Gathr: create an event form with title, category, date and time fields",
        },
      ],
    },
    accent: "#ff6b4a",
  },
  {
    slug: "npx-lassiecoder",
    title: "npx lassiecoder — in your terminal",
    kind: "NPM Package",
    filter: ["oss"],
    badges: ["Personal Project", "Open Source"],
    tags: ["NPM Package", "Node.js", "CLI"],
    summary:
      "A personalized command-line business card. Run one command and see a professional profile, skills and contact information — right in the terminal.",
    highlights: [
      "Zero-install: runs with a single npx command",
      "Showcases profile, skills and contact links in the terminal",
      "Published on npm",
    ],
    role: "Author & Maintainer",
    stack: "Node.js, npm",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lassiecoder/npx-lassiecoder",
      },
      {
        label: "View on npm",
        href: "https://www.npmjs.com/package/lassiecoder",
        primary: true,
      },
    ],
    mock: "term",
    accent: "#3a3a3a",
  },
];

const EXPERTISE = [
  {
    title: "Mobile App Development",
    body: "React Native apps for iOS and Android: state management, push notifications, deep linking, biometric auth and store releases.",
    chips: [
      "React Native",
      "Expo",
      "Redux",
      "Rematch",
      "Xcode",
      "Android Studio",
      "Flipper",
    ],
    proof: [
      {
        where: "Torum",
        what: "Migrated data layer from React Query to Redux",
        metric: "−30% crash rate",
      },
      {
        where: "Torum",
        what: "In-app + push notifications with deep-link routing to target screens",
      },
      {
        where: "EduFund",
        what: "Integrated push notifications targeting new users",
        metric: "+47% new-user activity",
      },
      {
        where: "Adecco",
        what: "Candidate, associate and client sign-in/sign-up screens in React Native",
      },
    ],
    // Sliced from assets/mobile-app-development.png
    panels: [
      {
        src: "assets/mobile-app-development-1.webp",
        alt: "Lock screen with Torum and EduFund push notifications",
      },
      {
        src: "assets/mobile-app-development-2.webp",
        alt: "Deep link torum://post/8421 opened from a notification, routing to the post screen",
      },
      {
        src: "assets/mobile-app-development-3.webp",
        alt: "Play Console release tracks: internal testing, alpha, beta rolling out at 20%, production",
      },
    ],
  },
  {
    title: "Web Development",
    body: "React, Next.js and Astro with TypeScript: component architecture, static site generation, third-party API integration and frontend performance.",
    chips: [
      "ReactJS",
      "Next.js",
      "Astro",
      "TypeScript",
      "Storybook",
      "SSG / SEO",
    ],
    proof: [
      {
        where: "Imaige.io",
        what: "Built from scratch: auth flows, payment gateway, responsive onboarding",
      },
      {
        where: "Kinnbook",
        what: "Astro SSG site with reusable components, page performance and SEO tuning",
      },
      {
        where: "Zataverse",
        what: "Optimized frontend data flow to remove redundant network requests",
      },
      { where: "EduFund", what: "Next.js white-label build for ICICI" },
    ],
    panels: [
      {
        src: "assets/web-app-1.webp",
        alt: "Lighthouse mobile audit for Kinnbook: performance, accessibility, best practices and SEO scores",
      },
      {
        src: "assets/web-app-2.webp",
        alt: "imaige.io landing page in a browser window",
      },
      {
        src: "assets/web-app-3.webp",
        alt: "Astro Card component source with typed props",
      },
    ],
  },
  {
    title: "Auth, Onboarding & eKYC",
    body: "OAuth and social login, multi-role sign-up/sign-in, white-label onboarding, KYC verification, biometric auth and payment integration.",
    chips: [
      "OAuth",
      "Social Login",
      "eKYC",
      "Biometrics",
      "Payments",
      "White-label",
    ],
    proof: [
      {
        where: "Socialaize",
        what: "Refactored OAuth integrations, social sign-up/sign-in and push handling",
      },
      {
        where: "Imaige.io",
        what: "Authentication flows and secure payment gateway integration",
      },
      {
        where: "Adecco",
        what: "White-label onboarding across client brands; eKYC flow refactor",
      },
      {
        where: "EduFund",
        what: "KYC for Indian + US investment accounts; face and fingerprint auth via third-party SDKs",
      },
    ],
    panels: [
      {
        src: "assets/auth-1.webp",
        alt: "Sign-in screen with email, Google and Apple options for candidates, associates and clients",
      },
      {
        src: "assets/auth-2.webp",
        alt: "eKYC step 2 of 3: OTP verification before document and face match",
      },
      {
        src: "assets/auth-3.webp",
        alt: "Checkout with server-verified totals and card payment",
      },
    ],
  },
  {
    title: "Release Automation & DevOps",
    body: "Fastlane for mobile builds and store deploys, GitOps for web, GitHub Actions CI gates, and App Store Connect / Play Console release tracks.",
    chips: [
      "Fastlane",
      "GitHub Actions",
      "GitOps",
      "AWS",
      "App Store Connect",
      "Play Console",
      "Jest",
    ],
    proof: [
      {
        where: "Adecco",
        what: "Fastlane (mobile) + GitOps (web) deployment pipelines",
        metric: "−60% release time",
      },
      {
        where: "Adecco",
        what: "GitHub Actions, branch protection and required status checks on PRs",
        metric: "−40% manual review",
      },
      {
        where: "Torum",
        what: "Play Console alpha/beta tracks; team guidelines for commits and PRs",
      },
      { where: "EduFund", what: "Fastlane build and deployment automation" },
    ],
    panels: [
      {
        src: "assets/release-devops-1.webp",
        alt: "Terminal running fastlane android beta: gradle bundleRelease, upload to Play Store beta track",
      },
      {
        src: "assets/release-devops-2.webp",
        alt: "CI run on a feature branch: lint, typecheck, unit tests and build all passed",
      },
      {
        src: "assets/release-devops-3.webp",
        alt: "Branch protection on main: require pull requests, status checks and up-to-date branches",
      },
    ],
  },
  {
    title: "AI Integration",
    body: "LLM APIs (Google Gemini, Azure OpenAI) for web apps, plus AI-assisted development with Claude Code, Copilot and Cursor.",
    chips: [
      "Gemini API",
      "Azure OpenAI",
      "Claude Code",
      "GitHub Copilot",
      "Cursor",
      "ChatGPT / Codex",
    ],
    proof: [
      {
        where: "Author",
        what: "E-book on building web apps with the Gemini API (Apple Books, Fable)",
      },
      {
        where: "Speaker",
        what: "Azure OpenAI Service integration, setup to production, at Microsoft Bangalore",
      },
    ],
    panels: [
      // ai-1/ai-2 are trimmed 1200px copies of the originals (removes a 1px export outline)
      {
        src: "assets/ai-1-web.webp",
        alt: "E-book cover: AI + Gemini for Web Developers, a beginner's practical guide by Priyanka Sharma",
      },
      {
        src: "assets/ai-2-web.webp",
        alt: "Tech talk at Microsoft Bangalore: Practical Guide to Azure OpenAI Service Integration, from setup to production",
      },
      {
        src: "assets/ai-3.webp",
        alt: "summarize.ts calling the Gemini API with the @google/genai SDK",
      },
    ],
  },
];

const EXPERIENCE = [
  {
    company: "Zataverse (formerly Black Leaf Digital)",
    linkedin: "https://www.linkedin.com/company/blackleafdigital/",
    role: "SDE2",
    where: "Los Angeles, CA",
    when: "Nov 2025 — Now",
    metric: ["4", "client products: Imaige.io, Socialaize, Kinnbook, Staryo"],
    points: [
      "Develop and maintain multiple client applications across React, React Native and Astro for web and mobile.",
      "Built the Imaige.io website from scratch — authentication flows, secure payment gateway integration and responsive onboarding, improving conversion and checkout reliability.",
      "Refactored Socialaize social authentication — OAuth integrations, sign-up/sign-in flows and push notification handling.",
      "Developed the Kinnbook marketing site in Astro with reusable components, optimized SSG, performance and SEO.",
      "Resolved production issues in Staryo — UI inconsistencies, stability and customer-reported usability bottlenecks.",
      "Integrated third-party APIs and optimized frontend data flow to cut redundant network requests.",
    ],
    chips: [
      "React",
      "React Native",
      "Astro",
      "TypeScript",
      "OAuth",
      "Payments",
    ],
  },
  {
    company: "The Adecco Group",
    linkedin: "https://www.linkedin.com/company/theadeccogroup/",
    role: "SDE1",
    where: "Bangalore, IN",
    when: "May 2023 — Nov 2025",
    metric: ["60%", "faster release time"],
    points: [
      "Developed a white-label user-onboarding solution enabling faster deployment across multiple client brands.",
      "Enhanced candidate, associate and client sign-in/sign-up screens for performance and maintainability.",
      "Automated mobile deployment with Fastlane and web deployment via GitOps, reducing release time by 60%.",
      "Refactored and optimized the eKYC process with clients, improving onboarding time and reducing support queries.",
      "Automated PR review with GitHub Actions, branch protection and required checks — 40% less manual review overhead.",
    ],
    chips: ["React Native", "Fastlane", "GitOps", "GitHub Actions", "eKYC"],
  },
  {
    company: "Torum Technology Sdn. Bhd.",
    linkedin: "https://www.linkedin.com/company/torum",
    role: "Mobile Application Developer",
    where: "Kuala Lumpur, MY",
    when: "May 2022 — May 2023",
    metric: ["30%", "fewer app crashes"],
    points: [
      "Boosted engagement with in-app and push notifications plus deep linking for seamless redirection.",
      "Built robust, well-tested, scalable components ready for future feature integration.",
      "Set up Google Play Console alpha and beta distribution, reducing manual release overhead.",
      "Replaced React Query with Redux for data management, reducing app crashes by 30%.",
      "Authored team guidelines for version control, commit practices and PR procedures.",
    ],
    chips: ["React Native", "Redux", "Deep Linking", "Play Console"],
  },
  {
    company: "EduFund",
    linkedin: "https://www.linkedin.com/company/edufund-app",
    role: "Product Engineer",
    where: "Bangalore, IN",
    when: "Aug 2020 — May 2022",
    metric: ["47%", "more new-user activity"],
    points: [
      "Implemented KYC verification for Indian and US investment accounts to assist non-KYC users.",
      "Integrated third-party tools for secure access via facial recognition and fingerprint scanning.",
      "Set up Firebase to track user activity, enabling age-based targeted marketing.",
      "Integrated push notifications, increasing new-user activity by 47%.",
      "Integrated Fastlane to optimize build and deployment workflows.",
      "Developed a white-label solution for ICICI, a major banking partner, using Next.js.",
    ],
    chips: ["React Native", "Next.js", "Firebase", "Fastlane", "KYC"],
  },
];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// Real preview images: xl for desktop/tablet, sm for phones (≤640px).
// One image renders statically; several become a slideshow (see initSlideshows).
// Intrinsic widths of images that have smaller -640/-1200 variants (made at build time),
// so the browser can download the size it actually displays.
const IMG_W = {"staryo-xl-01.webp": 2256, "staryo-xl-02.webp": 2256, "staryo-xl-03.webp": 2256, "staryo-xl-04.webp": 2256, "staryo-xl-05.webp": 2256, "socialaize-xl-01.webp": 2256, "socialaize-xl-02.webp": 2256, "socialaize-xl-03.webp": 2256, "socialaize-xl-04.webp": 2256, "edufund-web-xl-01.webp": 2256, "edufund-web-xl-02.webp": 2256, "gathr-xl-01.webp": 2256, "gathr-xl-02.webp": 2256, "gathr-xl-03.webp": 2256, "rn-build-doctor-xl-01.webp": 2256, "rn-build-doctor-xl-02.webp": 2256, "rn-build-doctor-xl-03.webp": 2256, "adecco-xl-01.webp": 2256, "adecco-xl-02.webp": 2256, "ai-1-web.webp": 1200, "ai-2-web.webp": 1200, "ai-3.webp": 1200, "auth-1.webp": 1200, "auth-2.webp": 1200, "auth-3.webp": 1200, "edu-xl.webp": 2256, "enterprise-sm-01.webp": 2256, "enterprise-sm-02.webp": 2256, "enterprise-sm-03.webp": 2256, "mobile-app-development-1.webp": 900, "mobile-app-development-2.webp": 900, "mobile-app-development-3.webp": 900, "portrait.webp": 1000, "release-devops-1.webp": 1200, "release-devops-2.webp": 1200, "release-devops-3.webp": 1200, "traya-xl.webp": 2256, "wayk-xl.webp": 2256, "web-app-1.webp": 1200, "web-app-2.webp": 1200, "web-app-3.webp": 1200};
function srcset(path) {
  const w = IMG_W[path.split("/").pop()];
  if (!w) return "";
  const sizes = [640, 1200].filter((v) => w > v * 1.15).map((v) => `${path.replace(/\.webp$/, `-${v}.webp`)} ${v}w`);
  return [...sizes, `${path} ${w}w`].join(", ");
}
const CARD_SIZES = "(max-width: 900px) 92vw, 520px";
const DETAIL_SIZES = "(max-width: 1240px) 92vw, 1128px";

function previewHTML(p, eager = false) {
  const slides = p.preview.slides || [p.preview];
  const multi = slides.length > 1;
  const pics = slides
    .map(
      (sl, i) => `<picture class="slide${i === 0 ? " is-active" : ""}">
      <source media="(max-width: 640px)" srcset="${sl.sm}" />
      <img src="${sl.xl}" srcset="${srcset(sl.xl)}" sizes="${eager ? DETAIL_SIZES : CARD_SIZES}" alt="${esc(sl.alt)}" ${i === 0 && eager ? 'fetchpriority="high"' : 'loading="lazy"'} />
    </picture>`,
    )
    .join("");
  const bars = multi
    ? `<span class="slide-bars">${slides.map((_, i) => `<span class="bar${i === 0 ? " on" : ""}" data-i="${i}"${eager ? ` role="button" tabindex="0" aria-label="Show screen ${i + 1} of ${slides.length}"` : ""}><i></i></span>`).join("")}</span>`
    : "";
  return `<div class="mock shots${multi ? " slideshow" : ""}">${pics}${bars}</div>`;
}

function mockHTML(p) {
  const style = `style="--accent:${p.accent};--scr:${p.screen || "#fafafa"}"`;
  if (p.mock === "dash") {
    const bars = [40, 62, 48, 80, 56, 92, 70, 85, 60, 98, 74, 88]
      .map((h) => `<i style="height:${h}%"></i>`)
      .join("");
    return `<div class="mock m-dark" ${style}><div class="dash"><div class="side"><i></i><i></i><i></i><i></i><i></i></div><div class="main"><div class="kpis"><b></b><b></b><b></b></div><div class="chart">${bars}</div></div></div></div>`;
  }
  if (p.mock === "term") {
    return `<div class="mock m-dark" ${style}><div class="term"><div class="bar"><i></i><i></i><i></i></div><pre><span class="g">$</span> npx lassiecoder
<span class="d">─────────────────────────────</span>
  Priyanka Sharma · SDE2
  React · React Native · Next.js
  <span class="d">github</span>  /lassiecoder
  <span class="d">web</span>     lassiecoder.com
<span class="g">$</span> <span class="cursor"></span></pre></div></div>`;
  }
  if (p.mock === "alarm") {
    const scr = (inner) =>
      `<div class="phone"><div class="scr">${inner}</div></div>`;
    return `<div class="mock m-dark" ${style}><div class="phones">
      ${scr(`<div class="b w60" style="background:#333"></div><div class="ring"></div><div class="b ac"></div>`)}
      ${scr(`<div class="clock">06:30</div><div class="b w80" style="background:#2a2a2a"></div><div class="b w60" style="background:#2a2a2a"></div><div class="b ac"></div>`)}
      ${scr(`<div class="b w60" style="background:#333"></div><div class="b big"></div><div class="b" style="background:#2a2a2a"></div><div class="b ac"></div>`)}
    </div></div>`;
  }
  const scr = (inner) =>
    `<div class="phone"><div class="scr">${inner}</div></div>`;
  return `<div class="mock m-dark" ${style}><div class="phones">
    ${scr(`<div class="b w60"></div><div class="b big"></div><div class="b"></div><div class="b w80"></div><div class="b ac"></div>`)}
    ${scr(`<div class="b w80"></div><div class="b"></div><div class="b big"></div><div class="b w60"></div><div class="b ac"></div>`)}
    ${scr(`<div class="b w60"></div><div class="b"></div><div class="b w80"></div><div class="b big"></div><div class="b ac"></div>`)}
  </div></div>`;
}

function cardHTML(p) {
  return `<a class="card reveal" href="#/work/${p.slug}" data-filter="${p.filter.join(" ")}">
    <div class="thumb">${p.preview ? previewHTML(p) : mockHTML(p)}<span class="badges">${p.badges.map((b) => `<span class="badge${b === "Real Project" ? " real" : ""}">${esc(b)}</span>`).join("")}</span><span class="open">↗</span></div>
    <h3>${esc(p.title)}</h3>
    <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
  </a>`;
}

/* =========================================================
   Render
   ========================================================= */
$("#grid").innerHTML = PROJECTS.map(cardHTML).join("");

$("#accordion").innerHTML = EXPERTISE.map(
  (s, i) => `<div class="acc-item reveal${i === 0 ? " open" : ""}">
    <button class="acc-head" aria-expanded="${i === 0}"><span>${esc(s.title)}</span><span class="ico">↗</span></button>
    <div class="acc-body"><div><div class="acc-inner">
      <div>
        <p>${esc(s.body)}</p>
        <div class="chips">${s.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
        <ul class="proof" aria-label="Where I've done this">${s.proof.map((r) => `<li><b>${esc(r.where)}</b><span>${esc(r.what)}</span>${r.metric ? `<em>${esc(r.metric)}</em>` : ""}</li>`).join("")}</ul>
      </div>
      <div class="acc-deck"><div class="mock shots slideshow">${s.panels.map((pn, i) => `<div class="slide${i === 0 ? " is-active" : ""}"><img src="${pn.src}" srcset="${srcset(pn.src)}" sizes="(max-width: 900px) 92vw, 520px" alt="${esc(pn.alt)}" loading="lazy" /></div>`).join("")}<span class="slide-bars">${s.panels.map((_, i) => `<span class="bar${i === 0 ? " on" : ""}" data-i="${i}" role="button" tabindex="0" aria-label="Show panel ${i + 1} of ${s.panels.length}"><i></i></span>`).join("")}</span></div></div>
    </div></div></div>
  </div>`,
).join("");

$("#xp").innerHTML = EXPERIENCE.map(
  (x, i) => `<li class="xp-row reveal${i === 0 ? " open" : ""}" data-i="${i}">
    <div class="xp-head">
      <span class="xp-co">
        <h3>${esc(x.company)}</h3>${
          x.linkedin
            ? `<a class="xp-li" href="${x.linkedin}" target="_blank" rel="noopener" aria-label="${esc(x.company)} on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg></a>`
            : ""
        }
        <span class="role">${esc(x.role)}</span>
      </span>
      <span class="when">${esc(x.when)}<span class="where">${esc(x.where)}</span></span>
      <!-- Stretched over the whole row (see .xp-toggle::before), so clicking anywhere expands it -->
      <button class="xp-toggle" aria-expanded="${i === 0}" aria-label="Show what I did at ${esc(x.company)}"><span class="ico">+</span></button>
    </div>
    <div class="xp-detail"><div>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="chips">${x.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
    </div></div>
  </li>`,
).join("");

$("#year").textContent = new Date().getFullYear();

/* =========================================================
   Interactions
   ========================================================= */
// Nav background on scroll
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
requestAnimationFrame(onScroll); // after layout, so reading scrollY doesn't force a synchronous reflow

// Theme toggle — circular reveal from the button via the View Transitions API
const root = document.documentElement;
const themeBtn = $("#themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

/* Slideshows: each progress bar's CSS fill animation is the timer — when it ends, the next
   slide comes in. Pausing the animation (off-screen) therefore pauses the slideshow too. */
const slideIO = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) =>
      en.target.classList.toggle("paused", !en.isIntersecting),
    ),
  { threshold: 0.25 },
);
function showSlide(ss, n) {
  const slides = ss.querySelectorAll(".slide");
  const bars = ss.querySelectorAll(".bar");
  const cur = +ss.dataset.i || 0;
  if (n === cur) return;
  slides.forEach((el, i) => {
    el.classList.toggle("is-active", i === n);
    el.classList.toggle("is-leaving", i === cur);
  });
  bars.forEach((b, i) => {
    b.classList.remove("on");
    b.classList.toggle("done", i < n);
  });
  void bars[n].offsetWidth; // restart the fill animation
  bars[n].classList.add("on");
  ss.dataset.i = n;
}
function initSlideshows(scope) {
  scope.querySelectorAll(".slideshow:not([data-ready])").forEach((ss) => {
    ss.dataset.ready = "";
    ss.dataset.i = 0;
    const count = ss.querySelectorAll(".slide").length;
    if (reduceMotion.matches) ss.classList.add("manual"); // no autoplay; bars still clickable on the project page
    ss.addEventListener("animationend", (e) => {
      if (!e.target.matches(".bar.on > i") || ss.classList.contains("manual"))
        return;
      showSlide(ss, ((+ss.dataset.i || 0) + 1) % count);
    });
    ss.querySelectorAll(".bar[role=button]").forEach((b) => {
      const pick = () => showSlide(ss, +b.dataset.i);
      b.addEventListener("click", pick);
      b.addEventListener(
        "keydown",
        (e) =>
          (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick()),
      );
    });
    slideIO.observe(ss);
  });
}
initSlideshows(document);

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeBtn.setAttribute("aria-pressed", dark);
  themeBtn.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme",
  );
  themeMeta.setAttribute("content", dark ? "#0b0b0c" : "#ffffff");
}
let currentTheme = root.dataset.theme === "dark" ? "dark" : "light";
setTheme(currentTheme);

themeBtn.addEventListener("click", () => {
  // Track the target theme immediately so rapid clicks don't read a stale value mid-transition
  const next = (currentTheme = currentTheme === "dark" ? "light" : "dark");
  try {
    localStorage.setItem("theme", next);
  } catch {}

  if (reduceMotion.matches) return setTheme(next);

  if (!document.startViewTransition) {
    // Fallback: crossfade colours
    root.classList.add("theme-fade");
    setTheme(next);
    setTimeout(() => root.classList.remove("theme-fade"), 550);
    return;
  }

  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );

  const vt = document.startViewTransition(() => setTheme(next));
  vt.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 750,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
});

// Follow OS theme changes until the visitor picks one explicitly
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {}
  if (!saved) setTheme((currentTheme = e.matches ? "dark" : "light"));
});

// Inspector cursor: crosshair + DevTools-style brackets around the hovered interactive element
const insp = $(".insp");
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const cross = $(".insp-cross", insp),
    box = $(".insp-box", insp),
    label = $(".insp-label", insp);
  const TARGETS = "a, button, [role=button], .acc-head, label, select";
  // Innermost wins: a link inside a Beyond Code card (incl. the Publication card's "View" label),
  // then any normal interactive element, then a Beyond Code card itself.
  // The e-book bar opts out entirely.
  const resolve = (el) =>
    el?.closest?.(".promo") ? null :
    el?.closest?.(".b-card .link-arrow, .ebook-cta, .xp-li") ||
    el?.closest?.(".xp-head") ||
    el?.closest?.(TARGETS) ||
    el?.closest?.(".b-card") ||
    null;
  const PAD = 6;
  let target = null,
    raf = 0,
    px = -1,
    py = -1,
    inside = false;

  // What is really under the pointer right now? (used after scroll, view changes, element moves)
  const hitTest = () =>
    inside && px >= 0 ? resolve(document.elementFromPoint(px, py)) : null;
  const setTarget = (el) => {
    if (el === target) return;
    target = el;
    insp.classList.toggle("has-target", !!el);
    if (el && !raf) raf = requestAnimationFrame(place);
  };

  // Keep the brackets glued to the element while it moves (hover lift, scroll, resize),
  // and drop/retarget them the moment the pointer is no longer over it.
  function place() {
    raf = 0;
    if (!target) return;
    let r = target.isConnected ? target.getBoundingClientRect() : null;
    if (!r || px < r.left || px > r.right || py < r.top || py > r.bottom) {
      const next = hitTest();
      setTarget(next);
      if (!next) return;
      r = next.getBoundingClientRect();
    }
    box.style.left = r.left - PAD + "px";
    box.style.top = r.top - PAD + "px";
    box.style.width = r.width + PAD * 2 + "px";
    box.style.height = r.height + PAD * 2 + "px";
    label.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    const below = r.bottom + PAD + 6 + 18 < innerHeight;
    label.style.left =
      Math.max(
        6,
        Math.min(
          r.right + PAD - label.offsetWidth,
          innerWidth - label.offsetWidth - 6,
        ),
      ) + "px";
    label.style.top =
      (below ? r.bottom + PAD + 6 : r.top - PAD - 6 - label.offsetHeight) +
      "px";
    raf = requestAnimationFrame(place);
  }

  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("insp-on"); // hide the native cursor only once a real mouse moves
      px = e.clientX;
      py = e.clientY;
      inside = true;
      cross.style.opacity = 1;
      // use `translate`, not `transform`: the hover `scale` would otherwise scale this offset too
      cross.style.translate = `${px}px ${py}px`;
    },
    { passive: true },
  );
  addEventListener("pointerover", (e) => {
    if (e.pointerType === "mouse") setTarget(resolve(e.target));
  });
  addEventListener("scroll", () => setTarget(hitTest()), { passive: true });
  addEventListener("hashchange", () =>
    requestAnimationFrame(() => setTarget(hitTest())),
  );
  document.documentElement.addEventListener("pointerleave", () => {
    inside = false;
    setTarget(null);
    cross.style.opacity = 0;
  });
  addEventListener("blur", () => {
    inside = false;
    setTarget(null);
    cross.style.opacity = 0;
  });
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    insp.classList.add("is-down");
    const ring = document.createElement("span");
    ring.className = "insp-ping";
    document.body.appendChild(ring);
    const at = (s) => `translate(${e.clientX}px, ${e.clientY}px) scale(${s})`;
    ring.animate(
      [
        { transform: at(0.15), opacity: 1 },
        { transform: at(1), opacity: 0 },
      ],
      {
        duration: reduceMotion.matches ? 200 : 520,
        easing: "cubic-bezier(.2,.7,.3,1)",
      },
    ).onfinish = () => ring.remove();
  });
  addEventListener("pointerup", () => insp.classList.remove("is-down"));
  // A real touch on a hybrid device brings the native cursor back
  addEventListener(
    "touchstart",
    () => {
      root.classList.remove("insp-on");
      setTarget(null);
    },
    { passive: true },
  );
}

/* Talks & events: the latest few from events/data.js (window.EVENTS, shared with the /events page),
   laid out in a staggered row with a road weaving between them. */
const TALK_TYPES = { speaking: "Speaker", hosting: "Host / MC", attending: "Attended" };
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const allEvents = (window.EVENTS || [])
  .filter((e) => TALK_TYPES[e.type] && /^\d{4}-\d{2}/.test(e.date || ""))
  .map((e, i) => ({ ...e, i }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.i - b.i);
// Events marked `home: true` in events/data.js are the ones shown here. Any spots left over (or all four,
// if none are marked) go to the newest MC/hosting gig, the newest talk, then the next most recent,
// one per organiser so the row isn't two events from the same community.
const pickedTalks = allEvents.filter((e) => e.home).slice(0, 4);
const organiser = (e) => (e.event || e.title).toLowerCase();
const fresh = (e) => !pickedTalks.includes(e) && !pickedTalks.some((p) => organiser(p) === organiser(e));
["hosting", "speaking"].forEach((t) => {
  const e = allEvents.find((x) => x.type === t && fresh(x));
  if (e) pickedTalks.push(e);
});
for (const e of allEvents) if (pickedTalks.length < 4 && fresh(e)) pickedTalks.push(e);
// Make sure one event attended is in the row too
if (!pickedTalks.some((e) => e.type === "attending")) {
  const e = allEvents.find((x) => x.type === "attending" && fresh(x));
  if (e) pickedTalks.splice(Math.min(pickedTalks.length, 3), 1, e);
}
pickedTalks.sort((a, b) => b.date.localeCompare(a.date) || a.i - b.i);

const talksTrack = $("#talksTrack");
if (!pickedTalks.length) $("#talks").hidden = true;
else {
  $("#talksCount").textContent = `[${String(allEvents.length).padStart(2, "0")}]`;
  const n = (t) => allEvents.filter((e) => e.type === t).length;
  $("#talksSub").textContent = [
    n("speaking") && `${n("speaking")} talk${n("speaking") > 1 ? "s" : ""}`,
    n("hosting") && `${n("hosting")} hosted`,
    n("attending") && `${n("attending")} attended`,
  ].filter(Boolean).join(" · ");
  const when = (d) => {
    const [y, m, day] = d.split("-").map(Number);
    return `${day ? day + " " : ""}${MON[m - 1]} ${y}`;
  };
  talksTrack.innerHTML =
    `<svg class="talks-road" aria-hidden="true"><path class="tr-base"/><path class="tr-lane"/><g class="tr-pins"></g>
      <circle class="tr-car" r="7"><animateMotion dur="9s" repeatCount="indefinite" rotate="auto"/></circle></svg>` +
    pickedTalks
      .map((e) => {
        const im = e.images?.[0];
        return `<a class="talk reveal ${e.type}" href="#/talks">
          <div class="talk-img">${im ? `<img src="${esc(im.src)}" alt="${esc(im.alt || "")}" loading="lazy" decoding="async" style="object-position:${esc(im.pos || "center")}" />` : ""}</div>
          <div class="talk-body">
            <span class="talk-meta"><span class="talk-badge"><i></i>${esc(e.role || TALK_TYPES[e.type])}</span><time datetime="${esc(e.date)}">${esc(when(e.date))}</time></span>
            <h3>${esc(e.title)}</h3>
            <span class="talk-where">${esc([e.event, e.place].filter(Boolean).join(" · "))}</span>
          </div>
        </a>`;
      })
      .join("");

  // The road: through a point just off each card (below the raised ones, above the lowered ones)
  const road = $(".talks-road", talksTrack);
  const buildTalksRoad = () => {
    const cards = [...talksTrack.querySelectorAll(".talk")];
    const W = talksTrack.clientWidth, H = talksTrack.clientHeight;
    road.setAttribute("viewBox", `0 0 ${W} ${H}`);
    if (getComputedStyle(road).display === "none") return;
    // offsetTop/Left: layout positions, unaffected by the cards' entrance and hover transforms
    const pts = cards.map((c, k) => {
      const x = c.offsetLeft + c.offsetWidth / 2, top = c.offsetTop, bottom = top + c.offsetHeight;
      return k % 2 ? { x, y: top - 34, edge: top } : { x, y: bottom + 34, edge: bottom };
    });
    const mid = H / 2;
    let d = `M-40,${mid}`, prev = { x: -40, y: mid };
    [...pts, { x: W + 40, y: mid }].forEach((p) => {
      const dx = p.x - prev.x;
      d += ` C${prev.x + dx * 0.5},${prev.y} ${p.x - dx * 0.5},${p.y} ${p.x},${p.y}`;
      prev = p;
    });
    road.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
    road.style.setProperty("--len", Math.ceil($(".tr-base", road).getTotalLength()));
    $(".tr-pins", road).innerHTML = pts
      .map((p, k) => `<g class="tr-pin ${cards[k].classList[2] || ""}"><line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.edge}"/><circle cx="${p.x}" cy="${p.y}" r="7"/></g>`)
      .join("");
    $("animateMotion", road).setAttribute("path", d);
  };
  buildTalksRoad();
  addEventListener("resize", buildTalksRoad);
  addEventListener("load", buildTalksRoad);
  document.fonts?.ready.then(buildTalksRoad);
  // Draw the road once the cards have come in
  new IntersectionObserver(
    ([en], obs) => {
      if (!en.isIntersecting) return;
      talksTrack.classList.add("drawn");
      obs.disconnect();
    },
    { rootMargin: "0px 0px -20% 0px" },
  ).observe(talksTrack);
}

// Speaking card: the whole card opens the LinkedIn post; "View slides" stays its own link
document.querySelectorAll(".b-card[data-href]").forEach((card) =>
  card.addEventListener("click", (e) => {
    if (e.target.closest("a") || getSelection().toString()) return; // inner links / text selection win
    window.open(card.dataset.href, "_blank", "noopener");
  }),
);

// Work filters
document.querySelectorAll(".filters button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filters button")
      .forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn); });
    const f = btn.dataset.filter;
    document.querySelectorAll("#grid .card").forEach((c) => {
      c.classList.toggle(
        "hide",
        f !== "all" && !c.dataset.filter.split(" ").includes(f),
      );
    });
  }),
);

// Expertise accordion (one open at a time)
document.querySelectorAll(".acc-item").forEach((item) =>
  $(".acc-head", item).addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".acc-item").forEach((o) => {
      o.classList.remove("open");
      $(".acc-head", o).setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      $(".acc-head", item).setAttribute("aria-expanded", "true");
    }
  }),
);

// Experience rows: click to expand, hover shows a floating metric tile
const preview = $("#xpPreview");
document.querySelectorAll(".xp-row").forEach((row) => {
  const btn = $(".xp-toggle", row);
  const head = $(".xp-head", row);
  const x = EXPERIENCE[row.dataset.i];
  btn.addEventListener("click", () => {
    const open = row.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  head.addEventListener("mouseenter", () => {
    preview.innerHTML = `<div class="tile"><b>${x.metric[0]}</b><small>${esc(x.metric[1])}</small></div>`;
    preview.classList.add("show");
  });
  head.addEventListener("mouseleave", () => preview.classList.remove("show"));
  // Pointing at the LinkedIn icon: hide the metric tile so it doesn't cover the link
  const li = $(".xp-li", row);
  li?.addEventListener("mouseenter", () => preview.classList.remove("show"));
  li?.addEventListener("mouseleave", () => head.matches(":hover") && preview.classList.add("show"));
});
addEventListener(
  "mousemove",
  (e) => {
    preview.style.left = e.clientX + 140 + "px";
    preview.style.top = e.clientY + "px";
  },
  { passive: true },
);

// Reveal on scroll + count-up stats. Elements reveal once they are 15% clear of the bottom edge, so the
// animation plays where it can be seen; siblings that arrive together are staggered.
function countUp(el) {
  const [, end, rest] = el.textContent.match(/^(\d+)(.*)$/) || [];
  if (!end) return;
  const t0 = performance.now(), dur = 1200;
  const tick = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + rest;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const io = new IntersectionObserver(
  (entries) =>
    entries
      .filter((en) => en.isIntersecting)
      .forEach(({ target: el }, i) => {
        io.unobserve(el);
        const delay = Math.min(i, 6) * 90;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add("in");
        if (el.matches(".stats")) el.querySelectorAll("strong").forEach(countUp);
        // drop the stagger once it has played, so hover transitions respond straight away
        setTimeout(() => (el.style.transitionDelay = ""), delay + 1200);
      }),
  { rootMargin: "0px 0px -15% 0px" },
);
const observeReveals = () =>
  document.querySelectorAll(".reveal:not(.in)").forEach((el) =>
    reduceMotion.matches ? el.classList.add("in") : io.observe(el),
  );
observeReveals();

// Ghost title parallax
const ghosts = [...document.querySelectorAll("[data-parallax]")];
let ticking = false;
addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ghosts.forEach((g) => {
        const r = g.parentElement.getBoundingClientRect();
        g.style.transform = `translateX(${(r.top - innerHeight / 2) * -0.15}px)`;
      });
      ticking = false;
    });
  },
  { passive: true },
);

// E-book bar: dismissing collapses it (see --promo-h) for this page view only; a new tab or refresh shows it again
$("#promoClose").addEventListener("click", () => root.classList.add("promo-off"));

// Copy email
const toast = $("#toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("show"), 1800);
}
$("#copyEmail").addEventListener("click", async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied ✓");
  } catch {
    showToast(email);
  }
});

/* =========================================================
   Open source: my pull requests to other people's repos, live from the GitHub API.
   Unauthenticated, so each visitor gets 60 requests an hour (search: 10 a minute);
   responses are cached in sessionStorage for 15 minutes.
   ========================================================= */
const GH_USER = "lassiecoder";
const OSS_HIDE = ["aditya579/medfetch"]; // 2018 file uploads to a friend's college project, not contributions
const OSS_ON_HOME = 5;
/* Visitors see merged pull requests only. The owner view also lists open and draft ones: open the site once
   with ?me and this browser remembers it (localStorage); ?me=off turns it off again.
   This only changes what the page lists, it isn't access control: the PRs are public on GitHub. */
const OSS_OWNER = (() => {
  try {
    const me = new URLSearchParams(location.search).get("me");
    if (me === "off") localStorage.removeItem("oss-owner");
    else if (me !== null) localStorage.setItem("oss-owner", "1");
    if (me !== null) history.replaceState(null, "", location.pathname + location.hash); // tidy the URL
    return localStorage.getItem("oss-owner") === "1";
  } catch {
    return false;
  }
})();
const OSS_SHOWN = OSS_OWNER ? ["merged", "open", "draft"] : ["merged"];
const OSS_QUERY = `author:${GH_USER} type:pr ${OSS_OWNER ? "" : "is:merged "}-user:${GH_USER} ${OSS_HIDE.map((r) => `-repo:${r}`).join(" ")}`;
const GH_SEARCH = `https://github.com/search?q=${encodeURIComponent(OSS_QUERY)}&type=pullrequests&s=created&o=desc`;

async function gh(path, accept = "application/vnd.github+json") {
  const key = `gh:${accept}:${path}`;
  try {
    const hit = JSON.parse(sessionStorage.getItem(key));
    if (hit && Date.now() - hit.t < 15 * 60e3) return hit.v;
  } catch {}
  const res = await fetch(`https://api.github.com${path}`, { headers: { Accept: accept } });
  if (!res.ok)
    throw new Error(res.status === 403 || res.status === 429 ? "GitHub's rate limit was reached" : `GitHub returned ${res.status}`);
  const v = await res.json();
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v }));
  } catch {}
  return v;
}

// Works for both search results (pull_request.merged_at) and full pull requests (merged_at)
const prState = (x) =>
  (x.pull_request?.merged_at ?? x.merged_at) ? "merged" : x.state === "closed" ? "closed" : x.draft ? "draft" : "open";
const STATE_LABEL = { merged: "Merged", open: "Open", draft: "Draft", closed: "Closed" };
const MERGE_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="12" r="2.2"/><path d="M6 7.2v9.6M6 7.4c0 3 3 4.6 9.8 4.6"/></svg>`;
const stateHTML = (s) =>
  `<span class="pr-state is-${s}">${s === "merged" ? MERGE_ICON : "<i></i>"}${STATE_LABEL[s]}</span>`;
const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); // PR titles use `code` spans

// Tells analytics.js how each GitHub load went ({ type: "loaded" | "error", view, ... }).
// analytics.js starts once the page is idle, so events are also kept in window.ossEvents for it to catch up on.
window.ossEvents = [];
function ossEvent(type, detail) {
  const ev = { type, ...detail };
  window.ossEvents.push(ev);
  dispatchEvent(new CustomEvent("oss", { detail: ev }));
}

let prsPromise = null;
function loadPRs() {
  prsPromise ||= gh(`/search/issues?q=${encodeURIComponent(OSS_QUERY)}&sort=created&order=desc&per_page=100`)
    .then((d) =>
      d.items
        .map((i) => {
          const [owner, name] = i.repository_url.split("/repos/")[1].split("/");
          return { owner, name, repo: `${owner}/${name}`, number: i.number, title: i.title, state: prState(i), created: i.created_at };
        })
        .filter((p) => OSS_SHOWN.includes(p.state)) // visitors: merged only; owner view: merged, open and draft
        .sort((a, b) => b.created.localeCompare(a.created)), // latest first
    )
    .then((prs) => {
      $("#ossCount").textContent = `[${String(prs.length).padStart(2, "0")}]`;
      return prs;
    })
    .catch((err) => {
      prsPromise = null; // let the next view try again
      throw err;
    });
  return prsPromise;
}

// i is the row's index in its list (map's second argument), kept for analytics
const prRowHTML = (p, i) => `<li class="pr-row reveal"><a href="#/open-source/${p.repo}/${p.number}" data-pos="${i + 1}" data-state="${p.state}">
    <span class="pr-repo" title="${esc(p.repo)}">${esc(p.owner)}/<b>${esc(p.name)}</b></span>
    <span class="pr-title">${inline(p.title)} <span class="pr-num">#${p.number}</span></span>
    ${stateHTML(p.state)}
    <time datetime="${p.created}">${fmtDate(p.created)}</time>
    <span class="pr-go" aria-hidden="true">→</span>
  </a></li>`;
const skeletonRows = (n) =>
  `<li class="pr-skel" aria-hidden="true"><span></span><span></span><span></span></li>`.repeat(n);
const ossError = (err, href = GH_SEARCH) =>
  `<li class="pr-empty">Couldn't load this from GitHub right now (${esc(err.message)}).<a class="link-arrow" href="${href}" target="_blank" rel="noopener">See it on GitHub ↗</a></li>`;

// Home section: the latest few. GitHub is only called once the section is near, so visitors
// who never scroll that far don't use up their rate limit.
const ossList = $("#ossList");
function renderOssHome() {
  ossList.innerHTML = skeletonRows(3);
  loadPRs().then(
    (prs) => {
      ossList.innerHTML = prs.length
        ? prs.slice(0, OSS_ON_HOME).map(prRowHTML).join("")
        : `<li class="pr-empty">No merged pull requests yet.</li>`;
      observeReveals();
      ossEvent("loaded", { view: "home", count: prs.length });
    },
    (err) => {
      ossList.innerHTML = ossError(err);
      ossEvent("error", { view: "home", reason: err.message });
    },
  );
}
new IntersectionObserver(
  (entries, obs) => {
    if (!entries.some((en) => en.isIntersecting)) return;
    obs.disconnect();
    renderOssHome();
  },
  { rootMargin: "800px 0px" },
).observe($("#open-source"));

// #/open-source: every contribution, latest first
function renderOssPage() {
  const body = $("#detailBody");
  const want = location.hash;
  body.innerHTML = `<div class="detail-hero"><div><h1>Open source contributions</h1></div></div><ol class="pr-list">${skeletonRows(5)}</ol>`;
  loadPRs().then(
    (prs) => {
      if (location.hash !== want) return;
      const repos = [...new Set(prs.map((p) => p.repo))];
      const merged = prs.filter((p) => p.state === "merged").length;
      body.innerHTML = `
    <div class="detail-hero">
      <div>
        <div class="tags"><span>Open Source</span><span>Live from GitHub</span>${OSS_OWNER ? `<span class="owner-tag">Owner view · open PRs are only shown to you</span>` : ""}</div>
        <h1>Open source contributions<small>/${OSS_OWNER ? `${prs.length} pull requests` : `${prs.length} merged pull requests`}</small></h1>
        <p>Fixes, features and docs I've contributed to projects I use, latest first. Open one to see why it was needed, how I fixed it and who merged it.</p>
        <div class="detail-actions">
          <a class="btn btn-dark" href="${GH_SEARCH}" target="_blank" rel="noopener">View on GitHub <span class="arrow">↗</span></a>
        </div>
      </div>
      <div class="detail-meta">
        <div><small>Merged</small><span>${OSS_OWNER ? `${merged} of ${prs.length}` : `${merged} pull request${merged === 1 ? "" : "s"}`}</span></div>
        <div><small>Repositories</small><span>${repos.map(esc).join(", ") || "None yet"}</span></div>
        ${prs.length ? `<div><small>Latest</small><span>${fmtDate(prs[0].created)}</span></div>` : ""}
      </div>
    </div>
    <ol class="pr-list">${prs.map(prRowHTML).join("") || `<li class="pr-empty">No merged pull requests yet.</li>`}</ol>`;
      observeReveals();
      ossEvent("loaded", { view: "list", count: prs.length });
    },
    (err) => {
      if (location.hash !== want) return;
      body.innerHTML = `<ol class="pr-list">${ossError(err)}</ol>`;
      ossEvent("error", { view: "list", reason: err.message });
    },
  );
}

// #/open-source/<owner>/<repo>/<number>: one pull request, with the write-up, the outcome and the files
function renderPR(owner, name, n) {
  const body = $("#detailBody");
  const want = location.hash;
  const path = `/repos/${owner}/${name}/pulls/${n}`;
  const onGitHub = `https://github.com/${owner}/${name}/pull/${n}`;
  body.innerHTML = `<div class="detail-hero"><div><div class="tags"><span>${esc(owner)}/${esc(name)}</span></div><h1 class="pr-h1">Pull request #${n}</h1></div></div><ol class="pr-list">${skeletonRows(4)}</ol>`;
  Promise.all([
    gh(path, "application/vnd.github.full+json"), // includes body_html: the description as GitHub renders it
    gh(`${path}/files?per_page=100`),
    loadPRs().catch(() => []),
  ]).then(
    ([d, files, prs]) => {
      if (location.hash !== want) return;
      document.title = `${d.title} · Priyanka Sharma (lassiecoder)`;
      const state = prState(d);
      const commits = `${d.commits} commit${d.commits === 1 ? "" : "s"}`;
      const base = `<code>${esc(d.base.ref)}</code>`;
      const outcome = {
        merged: `${esc(d.merged_by?.login || "A maintainer")} merged ${commits} into ${base} on ${fmtDate(d.merged_at)}`,
        closed: `Closed without merging on ${fmtDate(d.closed_at)}`,
        open: `Wants to merge ${commits} into ${base} · in review`,
        draft: `Draft · ${commits} so far`,
      }[state];
      const others = prs.filter((p) => !(p.repo === `${owner}/${name}` && p.number === n)).slice(0, 3);
      const fileHTML = (f) => {
        const cut = f.filename.lastIndexOf("/") + 1;
        return `<li><span class="pr-file" title="${esc(f.filename)}"><span class="dir">${esc(f.filename.slice(0, cut))}</span><b>${esc(f.filename.slice(cut))}</b></span><span class="pr-diff"><ins>+${f.additions}</ins><del>−${f.deletions}</del></span></li>`;
      };
      body.innerHTML = `
    <div class="detail-hero">
      <div>
        <div class="tags"><span>${esc(d.base.repo.full_name)}</span>${d.labels.map((l) => `<span>${esc(l.name)}</span>`).join("")}</div>
        <h1 class="pr-h1">${inline(d.title)}<small>/#${n}</small></h1>
        <p class="pr-line">${stateHTML(state)}<span>${outcome}</span></p>
        <div class="detail-actions">
          <a class="btn btn-dark" href="${onGitHub}" target="_blank" rel="noopener">View on GitHub <span class="arrow">↗</span></a>
          <a class="btn btn-light" href="${onGitHub}/files" target="_blank" rel="noopener">Files changed <span class="arrow">↗</span></a>
        </div>
      </div>
      <div class="detail-meta">
        <div><small>Opened</small><span>${fmtDate(d.created_at)}</span></div>
        ${state === "merged" ? `<div><small>Merged</small><span>${fmtDate(d.merged_at)}</span></div>` : ""}
        ${d.merged_by ? `<div><small>Merged by</small><span>${esc(d.merged_by.login)}</span></div>` : ""}
        <div><small>Branch</small><span>${esc(d.head.label)} → ${esc(d.base.ref)}</span></div>
      </div>
    </div>
    <div class="pr-stats">
      <div><b>${d.commits}</b><small>Commits</small></div>
      <div><b>${d.changed_files}</b><small>Files</small></div>
      <div><b class="add">+${d.additions}</b><small>Additions</small></div>
      <div><b class="del">−${d.deletions}</b><small>Deletions</small></div>
      <div><b>${d.comments + d.review_comments}</b><small>Comments</small></div>
    </div>
    <div class="pr-grid">
      <section class="pr-card"><h2>The fix</h2><div class="prose">${d.body_html || "<p>No description.</p>"}</div></section>
      <section class="pr-card pr-files"><h2>Files changed <span>${files.length}</span></h2><ul>${files.map(fileHTML).join("")}</ul></section>
    </div>
    ${others.length ? `<div class="detail-more"><h2>More contributions</h2><ol class="pr-list">${others.map(prRowHTML).join("")}</ol></div>` : ""}`;
      body.querySelectorAll(".prose a[href]").forEach((a) => {
        a.target = "_blank";
        a.rel = "noopener";
      });
      observeReveals();
      ossEvent("loaded", { view: "pr", pr: `${owner}/${name}/${n}`, state });
    },
    (err) => {
      if (location.hash !== want) return;
      body.innerHTML = `<ol class="pr-list">${ossError(err, onGitHub)}</ol>`;
      ossEvent("error", { view: "pr", pr: `${owner}/${name}/${n}`, reason: err.message });
    },
  );
}

/* =========================================================
   Detail views (hash routing): #/work/<slug>, #/open-source, #/open-source/<owner>/<repo>/<number>, #/talks
   ========================================================= */
const detail = $("#detail");
let lastScroll = 0;

function renderDetail(p) {
  // The next two projects in list order (wrapping), so each page suggests different work
  const at = PROJECTS.indexOf(p);
  const others = [1, 2].map((n) => PROJECTS[(at + n) % PROJECTS.length]);
  $("#detailBody").innerHTML = `
    <div class="detail-hero">
      <div>
        <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <h1>${esc(p.title)}<small${p.badges.includes("Real Project") ? ' class="real"' : ""}>/${p.badges.map(esc).join(" · ")}</small></h1>
        <p>${esc(p.summary)}</p>
        <div class="detail-actions">
          ${p.links.map((l) => `<a class="btn ${l.primary ? "btn-dark" : "btn-light"}" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} <span class="arrow">↗</span></a>`).join("")}
          <a class="btn btn-light" href="mailto:lassiecoder@gmail.com">Contact Me</a>
        </div>
      </div>
      <div class="detail-meta">
        <div><small>Type</small><span>${esc(p.kind)}</span></div>
        <div><small>Role</small><span>${esc(p.role)}</span></div>
        <div><small>Stack</small><span>${esc(p.stack)}</span></div>
      </div>
    </div>
    <div class="detail-shot">${p.preview ? previewHTML(p, true) : mockHTML(p)}</div>
    <div class="detail-note">
      <h2>Highlights</h2>
      <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
    </div>
    <div class="detail-more">
      <h2>More work</h2>
      <div class="grid">${others.map(cardHTML).join("")}</div>
    </div>`;
  observeReveals();
  initSlideshows($("#detailBody"));
}

// #/talks: every talk, MC gig and event attended, on the road timeline (events/timeline.js)
let closeTimeline = null;
function renderTalksPage() {
  closeTimeline?.();
  const all = window.Timeline ? Timeline.events() : [];
  const n = (t) => all.filter((e) => e.type === t).length;
  const places = new Set(all.map((e) => (e.place || "").split(",").pop().trim()).filter(Boolean));
  $("#detailBody").innerHTML = `
    <div class="detail-hero">
      <div>
        <div class="tags"><span>Speaking</span><span>Hosting &amp; MC</span><span>Community</span></div>
        <h1>Talks &amp; events<small>/${all.length} events</small></h1>
        <p>Where I speak, host and show up for the developer community: talks, MC gigs, conferences and the meetups that keep me learning. Open a photo to see more from the room.</p>
        <div class="detail-actions">
          <a class="btn btn-dark" href="mailto:lassiecoder@gmail.com?subject=Speaking%20%2F%20hosting%20invitation">Invite me to speak <span class="arrow">↗</span></a>
          <a class="btn btn-light" href="https://forms.gle/MLcypaSbFCefBdza7" target="_blank" rel="noopener">Collaboration form <span class="arrow">↗</span></a>
        </div>
      </div>
      <div class="detail-meta">
        <div><small>Talks</small><span>${n("speaking")}</span></div>
        <div><small>Hosted &amp; MC'd</small><span>${n("hosting")}</span></div>
        <div><small>Attended</small><span>${n("attending")}</span></div>
        ${places.size ? `<div><small>Where</small><span>${[...places].map(esc).join(", ")}</span></div>` : ""}
      </div>
    </div>
    <div id="talksTimeline"></div>`;
  if (window.Timeline) closeTimeline = Timeline.mount($("#talksTimeline"));
}

function openView(title, back, render) {
  if (!document.body.classList.contains("viewing")) lastScroll = scrollY;
  $("#backBtn").setAttribute("href", back);
  render();
  document.body.classList.add("viewing");
  detail.hidden = false;
  document.title = `${title} · Priyanka Sharma (lassiecoder)`;
  scrollTo({ top: 0, behavior: "instant" });
}

function route() {
  if (closeTimeline && location.hash !== "#/talks") (closeTimeline(), (closeTimeline = null));
  const m = location.hash.match(/^#\/work\/([\w-]+)/);
  const p = m && PROJECTS.find((x) => x.slug === m[1]);
  const pr = location.hash.match(/^#\/open-source\/([\w.-]+)\/([\w.-]+)\/(\d+)$/);
  if (p) openView(p.title, "#work", () => renderDetail(p));
  else if (pr) openView(`${pr[1]}/${pr[2]} #${pr[3]}`, "#/open-source", () => renderPR(pr[1], pr[2], +pr[3]));
  else if (location.hash === "#/open-source") openView("Open source contributions", "#open-source", renderOssPage);
  else if (location.hash === "#/talks") openView("Talks & events", "#talks", renderTalksPage);
  else if (document.body.classList.contains("viewing")) {
    document.body.classList.remove("viewing");
    detail.hidden = true;
    document.title = HOME_TITLE;
    const target = location.hash && document.querySelector(location.hash);
    if (target && location.hash !== "#work") target.scrollIntoView();
    else
      scrollTo({
        top: lastScroll || $("#work").offsetTop,
        behavior: "instant",
      });
  }
}
addEventListener("hashchange", route);
route();
