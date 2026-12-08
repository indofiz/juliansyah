/**
 * All page copy lives here, in English. Components read it through
 * getContent() (content/index.ts) or, client-side, useContent(), which give
 * the page's language; Indonesian is a dictionary over this file (site.id.ts).
 * Types: ./types.ts. The previous site (v1) is preserved at git tag `v1-legacy`.
 *
 * Placeholders: any string starting with "TODO:" is unconfirmed and renders
 * with a dashed outline. List them with: grep -n "TODO:" src/content/site.ts
 */

import { presensiStills } from "./mockups";
import type { AboutCard, ClientLogo, IconName, Link, MockNavItem, PlaygroundItem, ProcessStep, Project, ProofItem, Testimonial } from "./types";

export const site = {
  name: "Juliansyah",
  wordmark: { first: "JULIAN", second: "SYAH" },
  role: "Flutter developer, front-end developer and UI/UX designer",
  /** The home page <title> after the name (about 60 characters in all: Google cuts longer titles). */
  title: "Flutter & Front-end Developer, UI/UX Designer",
  /** Confirmed by the user (2026-11-13). Used for canonical URLs, the sitemap, robots.txt, JSON-LD and Open Graph. */
  url: "https://juliansyah.com",
  email: "juliansyah.ekt17@gmail.com",
  github: "https://github.com/indofiz",
  linkedin: "https://www.linkedin.com/in/julianui",
  dribbble: "https://dribbble.com/indofiz",
  city: "Pangkalpinang",
  region: "Bangka Belitung",
  location: "Pangkalpinang, Indonesia",
  /** IANA zone for WIB (UTC+7), which covers Bangka Belitung. */
  timeZone: "Asia/Jakarta",
  utcOffset: "UTC+7",
  /** Meta description and JSON-LD. At most ~160 characters: Google cuts longer ones. */
  description:
    "Flutter apps and web front-ends, designed and built by Juliansyah in Pangkalpinang, Indonesia. UI/UX, Flutter, React and Next.js, from first sketch to release.",
  /** The home page's sitemap date: change it when the page's content changes. */
  updated: "2026-11-21",
};

/** Social icons in the footer. A "TODO:" href renders as a dashed placeholder. */
export const socials: { icon: IconName; label: string; href: string }[] = [
  { icon: "github", label: "GitHub", href: site.github },
  { icon: "linkedin", label: "LinkedIn", href: site.linkedin },
  { icon: "dribbble", label: "Dribbble", href: site.dribbble },
  { icon: "mail", label: "Email", href: `mailto:${site.email}` },
];

/** Main navigation (desktop pill and mobile menu). "Hire me" goes to Contact. */
export const nav = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    // Hidden for launch: Playground.
    // { label: "Playground", href: "/#playground" },
    { label: "Contact", href: "/#contact" },
  ] satisfies Link[],
  hire: { label: "Hire me", href: "/#contact" },
  email: "Email me",
  menu: { open: "Open menu", close: "Close menu", label: "Main" },
  /** Palette picker (orb in the header). Palette names live in src/lib/palettes.ts. */
  accent: { label: "Accent color" },
  /** Language button (header) and row (phone menu). Language names live in src/lib/locales.ts. */
  language: { label: "Language" },
};

/* ---------------------------------------------------------------------------
 * 1. Hero: who are you?
 * ------------------------------------------------------------------------- */
/**
 * Working since 2020 (user, 2026-11-12): 6 in 2026, 7 in 2027. Counted at
 * build time (the page is static), so it goes up with the first deploy of the year.
 */
export const yearsOfExperience = new Date().getFullYear() - 2020;

export const hero = {
  /**
   * The pill above the headline: "<role> ✳ <experience>". The ✳ is drawn by Hero.tsx. Owner's copy, 2026-12-08.
   * `{years}` is replaced with yearsOfExperience by Hero.tsx.
   */
  eyebrow: { role: "Hi, I'm Product Engineer", experience: "{years}+ Years Exp" },
  /** Not shown in the hero any more; used as the footer line of the Open Graph image. */
  roles: "Flutter developer · Front-end developer · UI/UX designer",
  title: "I Design & Build Smart Web and Mobile Apps That Scale Your Business.",
  text: "Combining 6 years of frontend, mobile, and UI/UX expertise with modern AI workflows to turn complex ideas into fast, intuitive products—trusted by 12,000+ active users.",
  primary: { label: "Explore My Work", href: "/#work" },
  secondary: { label: "Let's Work Together", href: "/#contact" },
  /**
   * The dashboard under the buttons: a preview of the free design system.
   * The stat card is REAL (users, client logos). The sidebar, top
   * bar and the three tiles below it are SAMPLE data; the `tag` names the design system.
   */
  dashboard: {
    tag: "Moondance Design System",
    nav: [
      { icon: "grid", label: "Dashboard" },
      { icon: "folder", label: "Projects", tail: "chevron" },
      { icon: "cube", label: "Components", tail: "chevron" },
      { icon: "phone", label: "Mobile", tail: "hot" },
      { icon: "users", label: "Customers", tail: "chevron" },
      { icon: "file", label: "Reports" },
      { icon: "activity", label: "Analytics", tail: "ai" },
      { icon: "layers", label: "Tokens", tail: "new" },
      { icon: "message", label: "Messages" },
    ] satisfies MockNavItem[],
    pills: { hot: "Hot", ai: "AI", new: "New" },
    tour: "Product tour · 2 min",
    themes: ["Dark", "Light"],
    crumb: "Dashboard",
    docs: "Documentation",
    alerts: "3",
    greet: "Good evening, visitor",
    /** People using apps I've built (user's figure, 2026-11-11). */
    users: { value: "12K+", label: "people use my apps", apps: "Presensi PKP, PKP Smart and more" },
    /** Moving logo strip. Files in public/logos (from the v1 site); width/height are the PNG's real size. */
    clients: {
      label: "Organisations I've worked with",
      logos: [
        { name: "Linknet", src: "/logos/linknet.png", width: 562, height: 200 },
        { name: "Uswah", src: "/logos/uswah_salam.png", width: 540, height: 200 },
        { name: "Mabes TNI", src: "/logos/mabes_tni.png", width: 213, height: 200 },
        { name: "Kabupaten Malinau", src: "/logos/malinau.png", width: 159, height: 200 },
        { name: "Nizamia Andalusia", src: "/logos/nizamia.png", width: 200, height: 200 },
        { name: "Kota Pangkalpinang", src: "/logos/pangkalpinang.png", width: 163, height: 200 },
        { name: "THI", src: "/logos/thi.png", width: 200, height: 200 },
        { name: "Yayasan Al Azhar", src: "/logos/yayasan_pendidikan_alazhar.png", width: 200, height: 200 },
      ] satisfies ClientLogo[],
    },
    /** Sample data. */
    tiles: [
      { label: "Conversion rate", value: "3.8%" },
      { label: "Avg. session", value: "4m 12s" },
      { label: "Tickets resolved", value: "1,204" },
    ],
  },
};

/* ---------------------------------------------------------------------------
 * 2. Track record (section id "proof"): can I trust you? The first numbers.
 * ------------------------------------------------------------------------- */
export const proof = {
  badge: "Track record",
  title: "Proven in Production.",
  text: "Apps I've built and shipped for government, education and enterprise teams, live with real users. Your project gets the same standard.",
  /** Desktop only (hidden on phones, as on the old site). */
  primary: { label: "View work", href: "/#work" },
  secondary: { label: "Learn more", href: "/#about" },
  /** Keep labels short: they sit on one line next to the number. */
  items: [
    { icon: "users", value: "12K+", label: "App users" },
    // Presensi PKP's Crashlytics: 99.89% crash-free sessions (Android 1.0.8, 30 days to 2026-11-02;
    // presensi-mobile docs/bug-fixing/TOP_CRASHES_FIX_PLAN.md), rounded. Confirmed this way 2026-11-16.
    { icon: "shield", value: "99.9%", label: "Crash-free sessions" },
    // Same organisations as the logo strip in the hero, so the two never disagree.
    { icon: "award", value: String(hero.dashboard.clients.logos.length), label: "Client organisations" },
    { icon: "clock", value: `${yearsOfExperience}+`, label: "Years of experience" },
    { icon: "layers", value: "3", label: "Web, UI/UX & mobile" },
  ] satisfies ProofItem[],
};

/* ---------------------------------------------------------------------------
 * 3. Selected work: can you do what I need? Cards link to /work/<slug>.
 * ------------------------------------------------------------------------- */
export const work = {
  badge: "Selected work",
  /**
   * Uses the cards' own word ("Read the case study") and says each card holds more than pictures.
   * The non-breaking space keeps "Not Just" together, so phones break after the comma.
   */
  title: "Case Studies, Not\u00A0Just Screenshots.",
  /** Opens with the kinds of project (the cards' Flutter / Web / Design labels), then what a card opens to. */
  text: "Mobile apps, web apps and UI/UX projects. Open any card for the full story: the problem, my role, the decisions and the result.",
  labels: {
    caseStudy: "Read the case study",
    /** Names the slideshow of app screens, after the project name. */
    screens: "app screens",
    /** Accessible names of the phone itself, which pauses and plays the screens when tapped (no visible button). */
    pauseScreens: "Pause the screens",
    playScreens: "Play the screens",
    role: "Role",
    platform: "Platform",
    year: "Year",
    /** Screen-reader text for the key-technology line on the card. */
    keyTech: "Built with",
    /** "4.5 on Google Play": shown with a star; the count goes in `ratings`. */
    ratingOn: "on",
    ratings: "ratings",
    /** Lighthouse rings (work/ScoreRings.tsx). Caption: "<title> · <desktop|mobile>". */
    lighthouse: {
      title: "Lighthouse",
      desktop: "desktop",
      mobile: "mobile",
      performance: "Performance",
      accessibility: "Accessibility",
      bestPractices: "Best Practices",
      seo: "SEO",
      /** Screen readers hear "Performance: 92 out of 100". */
      outOf: "out of 100",
    },
  },
};

/** In display order. The first flagship gets the big card. */
export const projects: Project[] = [
  {
    slug: "pkp-smart",
    updated: "2026-12-08",
    name: "PKP Smart",
    // Only the super app itself: E-Parking, Smart Sampah, Pajak Online and the SSO get their own
    // entries (the user, 2026-12-08). Plan: docs/plans/pkp-smart.md.
    title: "One app and one account for Pangkalpinang's city services.",
    summary:
      "PKP Smart is the official super app of the Pangkalpinang city government. Citizens sign in once, verify who they are, and reach the city's services, news and updates from one home screen.",
    client: "Pemerintah Kota Pangkalpinang · Diskominfo",
    // The user, 2026-12-08: full stack in a team of four (a project manager, two backend
    // developers and them): the Flutter app, UI/UX and part of the auth backend.
    role: "Full stack: UI/UX, Flutter and auth backend",
    platforms: ["Flutter"],
    // The user, 2026-12-08. App Store: version 1.0 on 20 Aug, 1.3.0 on 12 Nov (checked 2026-12-08).
    year: "2026",
    status: "Live in production",
    // The user, 2026-12-08.
    metric: { value: "7,000+", label: "registered citizens" },
    keyTech: ["Clean Architecture", "BLoC", "Firebase"],
    // Links from the user, 2026-12-08. The App Store shows no rating yet (checked 2026-12-08).
    stores: {
      name: "PKP SMART Pangkalpinang",
      appStore: "https://apps.apple.com/us/app/pkp-smart-pangkalpinang/id6798504288",
      googlePlay: "https://play.google.com/store/apps/details?id=id.go.pangkalpinangkota.superapp",
    },
    media: {
      frame: "phone",
      label: "PKP Smart screens",
      caption: "PKP Smart · Flutter",
      // From the app's screenshot tool (super-apps-mobile/tool/screenshots): an invented citizen,
      // with the banners, services and news from the city's real public CMS feed. 1290×2796 WebP.
      screens: [
        { src: "/projects/pkp-smart/screens/home.webp", alt: "Home screen: a search bar, the city's services as a grid of tiles, news banners and the latest Pangkalpinang news", width: 1290, height: 2796 },
        { src: "/projects/pkp-smart/screens/services.webp", alt: "All services, grouped by category: taxes and fees, payments, education and tourism", width: 1290, height: 2796 },
        { src: "/projects/pkp-smart/screens/news.webp", alt: "Pangkalpinang news: the latest stories from the city, each with a photo and a bookmark button", width: 1290, height: 2796 },
        { src: "/projects/pkp-smart/screens/profile.webp", alt: "Profile: the citizen's account, settings for notifications, language and theme, and help", width: 1290, height: 2796 },
      ],
      // The same studio phone as Presensi: its screen is see-through, so any 430×932 screen fits.
      stills: { card: presensiStills.front, page: presensiStills.front },
    },
    flagship: true,
    // Facts: the user (2026-12-08), the super-apps-mobile repo (CLAUDE.md, pubspec, tests) and the App Store page.
    caseStudy: {
      problem: [
        "The Pangkalpinang city government wanted one official app where citizens handle parking, local taxes and city information without queuing or going to an office.",
        // The user, 2026-12-08.
        "Before PKP Smart, every city service stood on its own, and some were still handled by hand.",
      ],
      role: {
        summary: "In a team of four, I designed the app, built it in **Flutter** for Android and iPhone, and worked on part of the **auth backend**.",
        did: [
          "A team of four: a project manager, two backend developers, and me on **UI/UX design**, the **Flutter** app and part of the **auth backend**",
          "**Clean Architecture** with **BLoC**: data, domain and presentation in every feature, with typed errors mapped to friendly messages",
          "A home screen run from the city's **CMS**: banners, the service grid and categories, and news",
          "**Guest mode**: browse the home screen, news and services before creating an account",
          "**Account verification**: e-mail or WhatsApp **OTP**, then the citizen's ID (NIK) checked against **Dukcapil**, the civil registry",
          "Services that stay **locked** until the account is verified, with the missing steps listed in place",
          "Update and maintenance notices controlled from the CMS",
          "An activity feed and a notification inbox, with push through **Firebase Cloud Messaging**",
          "Light and dark themes, in Indonesian and English",
        ],
      },
      process: [
        {
          title: "Design",
          text: "I designed the app shell every citizen passes through: onboarding, sign-in, home, services, news, activity, notifications and profile, plus the verification steps.",
        },
        {
          title: "Development",
          text: "**Flutter** with **Clean Architecture** and **BLoC**, and **Firebase Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**. Every merge request runs the analyzer and the tests; **Codemagic** builds and uploads each release to the stores.",
        },
      ],
      stack: [
        { group: "Architecture", items: ["Clean Architecture", "BLoC", "GetIt", "Dio", "GoRouter", "Hive"] },
        { group: "Firebase", items: ["Crashlytics", "Performance Monitoring", "Analytics", "Cloud Messaging"] },
        { group: "Platforms", items: ["Android", "iOS"] },
        // super-apps-mobile, 2026-12-08: 251 test files, ~1,615 test cases; .gitlab-ci.yml, codemagic.yaml.
        { group: "Quality", items: ["1,600+ tests", "GitLab CI", "Codemagic"] },
      ],
      decisions: [
        {
          // super-apps-mobile CLAUDE.md: guest allowlist, soft-gate verification, the lock sheet.
          title: "Browse first, verify when it matters",
          why: "Anyone can open the app and look around as a guest. Verification is asked for only when a citizen opens a service that needs it, and the lock sheet lists exactly which steps are missing.",
        },
        {
          // CLAUDE.md: each OTP send is billed, so the first send starts only on an explicit tap;
          // the Dukcapil call is metered against a government contract (noRetry, not re-entrant).
          title: "Every paid call is a deliberate tap",
          why: "Each WhatsApp or e-mail code and each **Dukcapil** check costs the city money. A code is sent only when the citizen taps to send it, never on opening a page, and the identity check never retries on its own.",
          tradeoff: "One extra tap before the code arrives.",
        },
        {
          // CLAUDE.md: RemoteConfigGate is fail-open; a banner failure hides the section.
          title: "Fail open on the small things",
          why: "If the update notice or the banners can't load, the app carries on without them instead of showing an error. Only a real blocking notice, like maintenance, stops the citizen.",
        },
        {
          title: "Clean Architecture with BLoC",
          why: "Each feature splits **data, domain and presentation**, and every failure is typed and turned into a clear message, so the rules are tested without a device: **1,600+ tests**.",
        },
      ],
      // super-apps-mobile's screenshot tool, in the order a new citizen meets them. 1290×2796 WebP.
      gallery: [
        {
          src: "/projects/pkp-smart/screens/onboarding.webp",
          alt: "Onboarding: Pangkalpinang's Kilometre Zero monument above “Welcome to Smart App Pangkalpinang”",
          caption: "First launch",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/pkp-smart/screens/login.webp",
          alt: "Sign-in screen: the city emblem, a sign-in button, an “Explore first” button and account recovery through WhatsApp",
          caption: "Sign in, or explore first",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/pkp-smart/screens/guest.webp",
          alt: "The home screen for a guest: services, banners and news, with a lock on the services that need an account",
          caption: "Browsing as a guest",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/pkp-smart/screens/locked.webp",
          alt: "A sheet over the home screen: verify first to use Parkir, with two steps to finish, e-mail or WhatsApp and identity (NIK)",
          caption: "A locked service lists what's missing",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/pkp-smart/screens/otp.webp",
          alt: "WhatsApp verification: a six-digit code sent to the citizen's number, four digits typed, and a resend timer",
          caption: "WhatsApp code",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/pkp-smart/screens/verified.webp",
          alt: "Identity verified: the citizen's details matched against the civil registry at Dukcapil",
          caption: "Identity checked with Dukcapil",
          width: 1290,
          height: 2796,
        },
      ],
      result: {
        text: "Citizens of Pangkalpinang now have one verified account and one app for the city's services and news, on Android and iPhone.",
        metrics: [
          { value: "7,000+", label: "registered citizens" },
        ],
      },
    },
  },
  {
    slug: "presensi-pkp",
    updated: "2026-11-16",
    name: "Presensi PKP",
    // User, 2026-11-16: the app replaced PAPER sign-in sheets (not fingerprint machines),
    // and lateness or absence now cuts the employee's bonus.
    title: "GPS-verified check-ins replaced paper sign-in sheets for a city government.",
    summary:
      "The official attendance app for the Pangkalpinang city government. Civil servants check in with GPS and a selfie, request leave and review their history. Every late minute is on record, and bonus cuts are based on it.",
    client: "Pemerintah Kota Pangkalpinang · Diskominfo",
    // User, 2026-11-16: team of six; they were the designer and the Flutter developer.
    role: "UI/UX designer and Flutter developer",
    platforms: ["Flutter"],
    // UNCONFIRMED (asked 2026-11-16): the app's repo starts in April 2026.
    year: "2025",
    status: "Live in production",
    // Confirmed by the user, 2026-11-13.
    metric: { value: "7,000+", label: "active employees" },
    keyTech: ["Clean Architecture", "BLoC", "Firebase"],
    // Links from the user, 2026-11-16. `name` is the app's name in both stores.
    stores: {
      name: "Presensi Kota Pangkalpinang",
      appStore: "https://apps.apple.com/us/app/presensi-kota-pangkalpinang/id6805311056",
      googlePlay: "https://play.google.com/store/apps/details?id=id.go.pangkalpinangkota.presensipkp",
    },
    // As the Play page showed it on `checked` (the App Store shows no rating yet). Update by hand.
    rating: {
      value: "4.5",
      count: 28,
      store: "Google Play",
      href: "https://play.google.com/store/apps/details?id=id.go.pangkalpinangkota.presensipkp",
      checked: "2026-11-16",
    },
    media: {
      frame: "phone",
      label: "TODO: Presensi PKP check-in flow, screen recording",
      caption: "Presensi PKP · Flutter",
      // From the app's screenshot tool (presensi-mobile/tool/screenshots), which renders fake data.
      screens: [
        { src: "/projects/presensi-pkp/screens/home.webp", alt: "Home screen: today's clock, the check-in window and upcoming events", width: 1290, height: 2796 },
        { src: "/projects/presensi-pkp/screens/history.webp", alt: "Attendance history: the month's totals and each day's check-in and check-out times", width: 1290, height: 2796 },
        { src: "/projects/presensi-pkp/screens/login.webp", alt: "Sign-in screen: employee ID (NIK or NIP) and password", width: 1290, height: 2796 },
        { src: "/projects/presensi-pkp/screens/language.webp", alt: "First launch: choosing Bahasa Indonesia or English", width: 1290, height: 2796 },
      ],
      // Front on both (user, 2026-11-16: the card used three-quarter left before).
      stills: { card: presensiStills.front, page: presensiStills.front, tablet: presensiStills.tablet },
    },
    flagship: true,
    // Facts: the user (2026-11-16) and the presensi-mobile repo (code, docs/bug-fixing, release notes).
    // Plan and sources: docs/plans/presensi-case-study.md.
    caseStudy: {
      problem: [
        "Attendance used to be signed on paper. Someone who arrived late could still write down an on-time arrival, and some staff filled in the whole five-day week in one go.",
        "The record matters more now: the bonus is cut by how late someone is and by every absence. BKPSDMD, the city's civil service agency, needed attendance it could trust.",
      ],
      compare: {
        beforeTitle: "Paper sheet",
        afterTitle: "Presensi PKP",
        rows: [
          {
            before: "The time is whatever the person writes down.",
            after: "The time comes from the **server**, so changing the phone's clock does nothing.",
          },
          {
            before: "A whole week can be filled in at one sitting.",
            after: "Each check-in happens **on the day**, inside the office geofence, with a selfie. Fake GPS is refused.",
          },
          {
            before: "Nobody can tell how late anyone really was.",
            after: "Lateness is counted **to the minute**, and bonus cuts follow the record.",
          },
        ],
      },
      role: {
        summary: "I designed the app and built it in **Flutter** for Android, iPhone and iPad, from one codebase.",
        did: [
          "A team of six: a project manager, two backend developers, two cyber security specialists, and me on **UI/UX design** and the **Flutter** app",
          "**Clean Architecture** with **BLoC**: data, domain and presentation in every feature",
          "**Firebase**: **Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**",
          "Responsive layouts for **phones and tablets**, iPad included",
          "Check-in only inside the office geofence, shown on an OpenStreetMap view",
          "Fake-GPS and mock-location detection",
          "Photo capture at check-in as a second identity check",
          "Leave and permit requests with attachments",
          "Attendance history on a calendar",
        ],
      },
      process: [
        {
          title: "Discovery: listening to BKPSDMD",
          text: "I listened to BKPSDMD, the city's civil service agency, about what the paper sheets got wrong: late arrivals written down as on time, and whole weeks filled in at once.",
        },
        {
          title: "Design",
          // Tool and reviewers not given yet; add them here if you want them on the page.
          text: "I designed the check-in, leave and history flows myself, so the screens went straight into the Flutter build with no hand-off.",
        },
        {
          title: "Development",
          text: "**Flutter** with **Clean Architecture** and **BLoC**, and **Firebase Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**, so problems in the field show up on a dashboard. Released on Google Play and the App Store; version 1.0.9 fixed the four crashes Crashlytics ranked highest.",
        },
      ],
      stack: [
        { group: "Architecture", items: ["Clean Architecture", "BLoC", "GetIt", "Dio", "GoRouter"] },
        { group: "Firebase", items: ["Crashlytics", "Performance Monitoring", "Analytics", "Cloud Messaging"] },
        { group: "Platforms", items: ["Android", "iOS", "iPadOS"] },
        // presensi-mobile, 2026-11-16: 19 test files, 104 cases; codemagic.yaml.
        { group: "Quality", items: ["104 tests", "bloc_test", "Codemagic CI"] },
      ],
      decisions: [
        {
          title: "Server time, not the phone's clock",
          why: "Timestamps come from the server, so changing the device clock can't move a check-in.",
        },
        {
          title: "Refuse fake GPS",
          why: "Mock-location and spoofing attempts are detected and blocked, so a check-in means the person was really there.",
        },
        {
          // presensi-mobile docs/bug-fixing/TOP_CRASHES_FIX_PLAN.md: H1 = 282 events, up to 64 users on 1.0.8;
          // M2 (Android 13 camera, 2 users) not in 1.0.9.
          title: "Let Crashlytics set the priorities",
          why: "**Crashlytics** ranks every crash by how many people it hits. The top one, a Retry button on the location dialog that did nothing, reached up to 64 users on version 1.0.8. Version 1.0.9 fixed the top four.",
          tradeoff: "A rare camera crash on Android 13, seen by 2 users, waits for a later release.",
        },
        {
          // Claude's wording from the code (the user's own reason is still open).
          title: "Clean Architecture with BLoC",
          why: "Each feature splits **data, domain and presentation**, and every call returns a result or a typed failure, so the attendance rules are tested without a device: **104 tests**, BLoCs included.",
        },
        {
          // presensi-mobile: ResponsiveBody, breakpoints compact/regular/tablet, text scale clamped to 0.9–1.3 (lib/app.dart).
          title: "A bounded layout on tablets",
          why: "On an **iPad**, content stops at a readable width instead of stretching edge to edge, and system text size is capped at 1.3× so large fonts don't break the layout.",
        },
      ],
      // presensi-mobile's screenshot tool with SHOT_DEVICE=tablet (fake data), 1668×2388 WebP.
      // Shown on the studio tablet with the phone's home screen in front of it.
      tablet: {
        src: "/projects/presensi-pkp/screens/tablet-home.webp",
        alt: "The home screen on a tablet: the same cards as on the phone, held to a readable width in the middle of the screen",
        caption: "The same home screen on a phone and a tablet, from one codebase",
        width: 1668,
        height: 2388,
      },
      // presensi-mobile's screenshot tool (fake data), in check-in order. 1290×2796 WebP.
      gallery: [
        {
          src: "/projects/presensi-pkp/screens/checkin.webp",
          alt: "Check-in screen: the work unit, today's check-in time and the latest allowed time, and the button to take a photo and check in",
          caption: "Today's schedule",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/presensi-pkp/screens/camera.webp",
          alt: "Check-in camera with a frame to line up the face",
          caption: "Selfie at check-in",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/presensi-pkp/screens/success.webp",
          alt: "Check-in successful, with the recorded check-in time",
          caption: "Recorded",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/presensi-pkp/screens/refused.webp",
          alt: "Check-in refused: the phone is 248 metres outside the office radius",
          caption: "Refused outside the radius",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/presensi-pkp/screens/detail.webp",
          alt: "Attendance detail: check-in and check-out times, the photo taken at each, and where each was recorded",
          caption: "Photos and places on record",
          width: 1290,
          height: 2796,
        },
        {
          src: "/projects/presensi-pkp/screens/leave.webp",
          alt: "Leave request form: leave type, dates, reason and a required supporting document",
          caption: "Leave with a document",
          width: 1290,
          height: 2796,
        },
      ],
      result: {
        text: "Attendance is now recorded on the day, where people actually work, with lateness counted **to the minute**, and bonus cuts follow that record.",
        metrics: [
          { value: "7,000+", label: "active employees" },
          { value: "4.5★", label: "on Google Play, from 28 ratings" },
          // Crashlytics, Android 1.0.8, 30 days to 2026-11-02 (presensi-mobile TOP_CRASHES_FIX_PLAN.md).
          // The user said "99%"; the plan's default was the exact figure.
          { value: "99.89%", label: "crash-free sessions on Android" },
          { value: "3", label: "devices from one codebase: Android, iPhone and iPad" },
        ],
      },
    },
  },
  {
    slug: "malinau-portal",
    updated: "2026-11-17",
    name: "Malinau Regency Portal",
    title: "Modernised a regency's official portal, from one screen of icon links to a home for its services, news and announcements.",
    summary:
      "A new official portal for Malinau Regency in North Kalimantan, in Indonesian and English. It replaced a single screen of icon links with a site for public services, news, announcements, events and documents, in the brand colours the regency asked for, with Dayak patterns through the design.",
    // The user, 2026-11-17: their role was the front end; the purpose was to modernise the
    // portal; the colours follow the brand the regency asked for, with Dayak patterns. The rest
    // of the copy was left to me ("by your perspective"), so it only says what the live site and
    // the Wayback Machine show: no invented numbers or feedback. They've since left, and no code
    // is kept: read from the live site and the Wayback Machine on 2026-11-17. Old site (jQuery) last archived 2025-02-21; new one first archived
    // 2025-10-28, footer "© 2025".
    client: "Pemerintah Kabupaten Malinau",
    role: "Front-end developer",
    platforms: ["Web"],
    year: "2025",
    // No score, at the user's request. Counted on the live homepage, 2026-11-17.
    metric: { value: "13", label: "public services linked from the homepage" },
    media: {
      frame: "browser",
      label: "Malinau Regency Portal, homepage",
      caption: "Malinau Regency Portal · Next.js",
      // The live site at 1440×900, 2×, scaled to 2560×1600, the hero slider held on its first
      // photo (scripts/tours/malinau-*.json): the frame both scroll videos start and end on.
      screens: [
        {
          src: "/projects/malinau/screens/home.webp",
          alt: "Malinau Regency Portal homepage: “Welcome to Malinau Regency Portal” over a photo of a man in Dayak ceremonial dress, above the four values Indah, Tertib, Makmur and Unggul",
          width: 2560,
          height: 1600,
        },
      ],
      // Recorded from the live site, 2026-11-17. card: hero → main services → services → news →
      // back up, 10 s, 960×600. page: the whole homepage, 21 s, 1280×800.
      scroll: {
        card: { webm: "/projects/malinau/video/card.webm", mp4: "/projects/malinau/video/card.mp4" },
        page: { webm: "/projects/malinau/video/full.webm", mp4: "/projects/malinau/video/full.mp4" },
      },
    },
    caseStudy: {
      problem: [
        "Malinau Regency's old homepage was a single screen of eleven icon links over a photo. In February 2025 one of them still pointed to COVID-19 information, and services, news and data each sat behind an icon of its own.",
        "The aim was to modernise it: one portal where residents find public services, news and announcements, in the brand colours the regency asked for, and recognisably Malinau's.",
      ],
      compare: {
        beforeTitle: "The old homepage, February 2025",
        afterTitle: "The new portal",
        rows: [
          {
            before: "One screen of eleven icon links over a photo",
            after: "A full homepage: main services first, then news, announcements, gallery and video",
          },
          {
            before: "Each service behind its own icon",
            after: "**13 public services** in one grid, the main ones in a carousel under the hero",
          },
          {
            before: "A COVID-19 link still on the front page in 2025",
            after: "Latest announcements with their dates and documents",
          },
        ],
        shots: {
          before: {
            src: "/projects/malinau/screens/before-2025-02.webp",
            alt: "The old Malinau homepage: eleven icon links, among them Informasi Covid-19, over a photo of Dayak dancers",
            width: 1440,
            height: 900,
            caption: "Before: malinau.go.id in February 2025 (Wayback Machine)",
          },
          after: {
            src: "/projects/malinau/screens/home.webp",
            alt: "The new Malinau Regency Portal homepage",
            width: 2560,
            height: 1600,
            caption: "After: the new portal",
          },
        },
      },
      role: {
        summary: "I was the front-end developer: I built what residents see and use, in Next.js, from the homepage to the news, events and document pages.",
        did: [
          "The homepage in Next.js: main services first, then news, announcements, gallery and video",
          "The regency's navy and orange set once as brand colours, and the Dayak ornaments placed in the layout",
          "Indonesian and English versions, switched from the header",
          "Pages for the profile, news, events, announcements and the document repository",
          "Responsive layouts with Tailwind CSS, from phone to desktop",
        ],
      },
      process: [
        {
          title: "Layout",
          text: "Built the homepage so the main services sit straight under the hero, before news, announcements, the gallery and video.",
        },
        {
          title: "Brand and pattern",
          text: "Set the regency's navy and orange once as brand colours and placed the Dayak ornaments where they frame content without competing with it.",
        },
        {
          title: "Languages and content",
          text: "Indonesian and English routes in Next.js; photos and documents load from the regency's own CDN.",
        },
      ],
      // Read from the live site's response headers, HTML and CSS, 2026-11-17.
      stack: [{ group: "Front end", items: ["Next.js", "Tailwind CSS", "shadcn/ui"] }],
      decisions: [
        {
          title: "The brand colours the regency asked for",
          why: "Navy **#003466** and orange **#FE7700** are set once as brand colours and carry the section titles, the panels and the main buttons, so every page reads as the regency's.",
        },
        {
          title: "Dayak patterns, used with restraint",
          why: "Dayak ornaments frame the main services, sit in the corners of the regent's welcome and the announcements, and open the footer as a coloured band, so the portal looks like Malinau without getting in the way of the content.",
        },
        {
          title: "Services before news",
          why: "The main services sit straight under the hero, so someone who came for a service reaches it without scrolling past the latest news.",
        },
        {
          title: "Two languages",
          why: "Every visitor can switch between Indonesian and English from the header.",
        },
      ],
      brand: {
        colors: [
          { label: "Brand navy", hex: "#003466" },
          { label: "Brand orange", hex: "#FE7700" },
        ],
        details: [
          {
            src: "/projects/malinau/screens/detail-services.webp",
            alt: "Main Services on the portal: Dayak ornaments in both top corners, the title in navy, the orange SAGET button in the header",
            width: 1600,
            height: 556,
            caption: "Dayak ornaments frame the main services; navy titles, the orange button in the header.",
          },
          {
            src: "/projects/malinau/screens/detail-footer.webp",
            alt: "The portal's footer, opened by a band of Dayak pattern in yellow, teal and grey",
            width: 1600,
            height: 556,
            caption: "A band of Dayak pattern opens the footer.",
          },
        ],
      },
      result: {
        text: "Live since 2025 at malinau.go.id, it's where the regency now publishes its news, announcements and documents, in Indonesian and English, with its services one click from the homepage.",
        metrics: [],
      },
      links: [{ label: "Visit the live site", href: "https://malinau.go.id" }],
    },
  },
  {
    slug: "alindo-company-website",
    updated: "2026-11-17",
    name: "Alindo Company Website",
    title: "Redesigned an IT company's website so visitors see what it does from the first screen.",
    summary:
      "A redesign of the company website for Alindo, an IT company offering six services and six products, from web and mobile apps to AI and cloud. I worked alone, from UX and visual design in Figma to the HTML, Tailwind and JavaScript build.",
    // Confirmed by the user, 2026-11-15: solo, 2026, Figma + Claude, Tailwind, plain HTML,
    // every page designed and built by them. It went live and has since been replaced.
    // No links: neither the company's site nor any copy of the build is shown.
    client: "PT Alnair Inovasi Solusindo (Alindo)",
    // The user, 2026-11-17: "UI UX | Front End", as written.
    role: "UI UX | Front End",
    platforms: ["Design", "Web"],
    year: "2026",
    // Lighthouse 13.6 on the local build, median of 5 runs, 2026-11-17
    // (docs/evidence/alindo/lighthouse.md). Chosen by the user. Mobile performance was 60.
    metric: { value: "92", label: "Lighthouse performance, desktop" },
    lighthouse: { device: "desktop", performance: 92, accessibility: 92, bestPractices: 96, seo: 100 },
    media: {
      frame: "browser",
      label: "Alindo company website, homepage",
      caption: "Alindo · HTML and Tailwind",
      // The local build at 1440×900, 2×, scaled to 2560×1600 (scripts/record-scroll.mjs with a
      // .png): the frame both scroll videos start and end on, so they fade in without a shift.
      screens: [
        {
          src: "/projects/alindo/screens/home.webp",
          alt: "Alindo homepage: the headline “Engineering Digital Solutions for a Better Tomorrow” above four reasons to choose Alindo",
          width: 2560,
          height: 1600,
        },
      ],
      // Recorded from the local build, 2026-11-17 (scripts/tours/alindo-*.json).
      // card: hero → About → Services → back up, 8 s, 960×600. page: the whole homepage, 18 s, 1280×800.
      scroll: {
        card: { webm: "/projects/alindo/video/card.webm", mp4: "/projects/alindo/video/card.mp4" },
        page: { webm: "/projects/alindo/video/full.webm", mp4: "/projects/alindo/video/full.mp4" },
      },
    },
    // Noindex until the metric and result are in.
    dummy: true,
    caseStudy: {
      problem: [
        "Alindo offers six services and six products, from web and mobile apps to AI, cloud and cyber security. The website had to explain all of that to a first-time visitor, give every service and product its own page, show the clients and partners behind it, and lead to a project enquiry.",
        "TODO: what wasn't working on the old page, or what Alindo asked for.",
      ],
      role: {
        summary: "I worked alone, from UX and visual design in Figma to slicing the design and building it in HTML, CSS and JavaScript.",
        did: [
          "Site map and wireframes for every page",
          "Visual design in Figma, in the brand's navy and orange",
          "A page for each of the six services and six products, plus about, contact and the portfolio",
          "Slicing the design into assets: logo, icons and illustrations",
          "Responsive HTML with Tailwind CSS, from phone to desktop",
          "A mega menu for the six products, a mobile menu and a navbar that changes on scroll, in plain JavaScript",
          "Scroll animations with GSAP and ScrollTrigger",
          "Labelled sections and menus for screen readers, and lazy-loaded images",
        ],
      },
      process: [
        {
          title: "Structure",
          text: "Mapped the site around Alindo's offer: a homepage that runs from why choose us through the six services, clients, partners and technology alliance to a call to start a project, then a page for each service and product.",
        },
        {
          title: "Design",
          text: "Designed every page in Figma in the brand's navy and orange, with the Outfit typeface.",
        },
        {
          title: "Build",
          text: "Sliced the design into HTML with Tailwind, wrote the interactions in plain JavaScript and the motion with GSAP, with Claude as an AI assistant.",
        },
      ],
      decisions: [
        {
          title: "One message above the fold",
          why: "The headline, both next steps (start a project, see the products) and four reasons to choose Alindo all fit on the first screen, so a visitor knows what the company does without scrolling.",
        },
        {
          title: "Plain HTML and Tailwind, no framework",
          why: "Static pages with no build step, so the site can be hosted anywhere and handed over as files.",
          tradeoff: "Tailwind's CDN script builds the styles in the browser on every visit. A compiled CSS file would load faster.",
        },
        {
          title: "One shared script for the site chrome",
          why: "The navbar, mobile menu and mega menu live in one file that every page loads, while each page loads only its own animations.",
        },
        {
          title: "Motion that follows the scroll",
          why: "GSAP's ScrollTrigger brings each section in as it reaches the screen: the reasons to choose Alindo, a split reveal for About, a dark reveal for the services and a scatter for the client logos.",
        },
      ],
      result: {
        text: "TODO: client feedback, or what changed after it went live in 2026.",
        // The Lighthouse scores show as rings above (project.lighthouse).
        metrics: [],
      },
    },
  },
];

/** Headings on the case study pages (/work/<slug>). */
export const caseStudyLabels = {
  back: "All work",
  problem: "The problem",
  compare: "Before and after",
  role: "My role",
  stack: "Built with",
  screens: "Screens",
  /** Store badges: the link's accessible name is "<download> <app name> <on> <store>". */
  getApp: "Get the app",
  download: "Download",
  on: "on",
  appStore: "the App Store",
  googlePlay: "Google Play",
  process: "Process",
  decisions: "Key decisions",
  tradeoff: "Trade-off",
  result: "Result",
  links: "Links",
  next: "Next project",
  ogEyebrow: "Case study",
  /** A case study's <title> after the project name ("Presensi PKP · Flutter case study"). */
  seoTitle: "{platforms} case study",
  /** Brand colours and close-ups of the identity (caseStudy.brand). */
  brand: "Brand and pattern",
};

/* ---------------------------------------------------------------------------
 * 4. How I work (section id "process"): what's it like to work with you?
 * Main's "Seamless from Call to Launch" layout: copy | steps | the globe,
 * where the globe turns into the lit step's picture. The pictures are 3D
 * scenes in lib/stepScenes.ts, matched by step `id`.
 * ------------------------------------------------------------------------- */
export const howIWork = {
  badge: "How I work",
  title: "From First Sketch to Live App.",
  text: "No hand-off between designer and developer: the person you brief is the person who ships it.",
  primary: { label: "Start a project", href: "/#contact" },
  secondary: { label: "See my work", href: "/#work" },
  /** Shown as "Step 01", "Step 02"… above each title. */
  stepLabel: "Step",
  steps: [
    {
      id: "discover",
      title: "Discover",
      text: "A call about your users, your goals and your deadline. You get a written scope before any work starts.",
    },
    {
      id: "design",
      title: "Design",
      text: "Wireframes first, then Figma screens built on a design system, so you can click through the app before any code exists.",
    },
    {
      id: "build",
      title: "Build",
      text: "Flutter for mobile, React and Next.js for the web, built from the same design tokens, with test builds along the way.",
    },
    {
      id: "launch",
      title: "Launch",
      text: "Testing on real devices, release to the stores or the server, and support after go-live.",
    },
  ] satisfies ProcessStep[],
};

/* ---------------------------------------------------------------------------
 * 5. About: who are you, and can you do what I need? Main's "Under One
 * Roof" layout: three cards either side of an empty middle column, where
 * the particle portrait forms. The first card is about you; the other five
 * are your expertise, grouped by what the client gets (tools underneath).
 * ------------------------------------------------------------------------- */
export const about = {
  title: "From Design to Production, Under One Roof.",
  photo: {
    src: "/image-me.png",
    alt: "Juliansyah, smiling, in a green batik shirt against an orange background",
    width: 1024,
    height: 1024,
  },
  toolsLabel: "Tools",
  socialsLabel: "Find me online",
  /**
   * Desktop rows read across the portrait: Who I am | Web, Flutter |
   * Motion, UI/UX | Performance. Phones swipe through left, then right.
   */
  cards: {
    left: [
      {
        id: "me",
        icon: "user",
        photo: true,
        title: "Who I am",
        place: `${site.city}, ${site.region}`,
        text: "A designer who codes. I design apps, then build them myself, for mobile and the web.",
        socials: true,
      },
      {
        id: "mobile",
        icon: "flutter",
        title: "Cross-platform mobile apps",
        text: "One codebase for Android and iOS, on an architecture your team can keep extending.",
        tools: ["Flutter", "Dart", "BLoC", "Riverpod", "Firebase"],
      },
      {
        id: "design",
        icon: "pen",
        title: "UI/UX and design systems",
        text: "Flows, wireframes and prototypes, plus the tokens and components that keep design and code in sync.",
        tools: ["Figma", "Prototyping", "Design tokens", "Component libraries"],
      },
    ],
    right: [
      {
        id: "web",
        icon: "typescript",
        title: "Type-safe web apps",
        text: "Fast, accessible sites and web apps, built straight from the design with no hand-off gap.",
        tools: ["React", "Next.js", "TypeScript"],
      },
      {
        id: "motion",
        icon: "spark",
        title: "Motion and interaction",
        text: "Transitions and micro-interactions that explain what just happened.",
        tools: ["Flutter animations", "GSAP", "Rive"],
      },
      {
        id: "performance",
        icon: "gauge",
        title: "Performance and accessibility",
        text: "Core Web Vitals budgets and WCAG AA from the first commit, checked before launch.",
        tools: ["Lighthouse", "Core Web Vitals", "WCAG AA"],
      },
    ],
  } satisfies { left: AboutCard[]; right: AboutCard[] },
};

/* ---------------------------------------------------------------------------
 * 6. Playground: small experiments people can play with. Each tile loads
 * only near the viewport and pauses (or unloads) when it leaves.
 * ------------------------------------------------------------------------- */
const experiment = (n: number, kind: PlaygroundItem["kind"]): PlaygroundItem => ({
  slug: `experiment-${n}`,
  title: `TODO: experiment ${n} name`,
  text: "TODO: one line on what it explores",
  kind,
  media: { frame: "browser", label: `TODO: experiment ${n} preview loop` },
  tags: ["TODO: tool"],
});

export const playground = {
  badge: "Playground",
  title: "Small experiments, built for fun.",
  text: "Motion studies and interface ideas I build between projects. Go ahead and play.",
  labels: { open: "Open", load: "Load experiment", source: "Source" },
  items: [
    experiment(1, "iframe"),
    experiment(2, "video"),
    experiment(3, "video"),
    experiment(4, "iframe"),
    experiment(5, "video"),
    experiment(6, "video"),
  ],
};

/* ---------------------------------------------------------------------------
 * 7. Testimonials: can I trust you? Real quotes only, with permission.
 * ------------------------------------------------------------------------- */
const quote = (n: number): Testimonial => ({
  quote: `TODO: a one- or two-sentence quote from client ${n}, used with permission.`,
  name: `TODO: client ${n} name`,
  role: "TODO: role",
  company: "TODO: company",
});

export const testimonials = {
  badge: "Kind words",
  /** Opens with the answer to "can I trust you?"; "teams" is the word Track record uses for clients. */
  title: "Trusted by the Teams I've Built For.",
  /** Where the quotes come from, so they read as real; it keeps the rule above (with permission). */
  text: "Clients on what working together was like, quoted with their permission.",
  items: [quote(1), quote(2), quote(3)],
};

/* ---------------------------------------------------------------------------
 * 8. Contact: how do I reach you? One obvious next step.
 * ------------------------------------------------------------------------- */
export const contact = {
  badge: "Contact",
  title: "Tell me what you're building.",
  text: "One message is enough to start: what you're making, who it's for and when you need it.",
  primary: "Email me",
  /**
   * Every email link on the card opens with this filled in, so nobody starts
   * from a blank page. The body asks the three questions from `text`.
   */
  mail: {
    subject: "Project enquiry via your portfolio",
    body: "Hi Juliansyah,\n\nWhat I'm building:\n\nWho it's for:\n\nWhen I need it:\n\n",
  },
  copy: {
    /** Screen readers hear `label`; the button shows `idle`, then `done`. */
    label: "Copy email address",
    idle: "Copy",
    done: "Copied",
    announce: "Email address copied",
    /** When the browser won't copy, the address is selected instead. */
    failTouch: "Address selected. Copy it from the menu.",
    failKeys: "Address selected. Press ⌘C or Ctrl+C.",
  },
  /**
   * Second button: opens WhatsApp (app on phones, web elsewhere) with the same
   * three questions as the email. Number in international format, digits only.
   */
  whatsapp: {
    label: "WhatsApp me",
    number: "6283175087363",
    text: "Hi Juliansyah, I found you through your portfolio.\n\nWhat I'm building:\nWho it's for:\nWhen I need it:",
  },
  /**
   * The round button in the bottom-right corner of every page
   * (ChatButton.tsx). Same number and first message as `whatsapp` above;
   * `label` is its name (shown on hover on desktop).
   */
  chat: { label: "Chat on WhatsApp" },
  /** Quiet line for recruiters. Links: footer.resume.href and site.linkedin. */
  hiring: { text: "Hiring for a role?", resume: "Résumé", linkedin: "LinkedIn" },
  /** The card beside the buttons: who answers, when, and what happens after. */
  card: {
    sub: "You talk to me directly.",
    availabilityLabel: "Availability",
    /** User's words, 2026-11-13: "I can take any project now, open to remote work also". */
    availability: "Taking new projects now · open to remote work",
    nextTitle: "What happens next",
    /** `{reply}` is replaced with `reply` below. */
    steps: [
      "You send a few lines by email or WhatsApp, in English or Bahasa Indonesia.",
      "I reply with my questions {reply}.",
      "A short call, then a written scope before any work starts.",
    ],
    /** Reads after "I reply with my questions…". */
    /** Filled in by Claude at the user's request (2026-11-13), from the placeholder's own example. */
    reply: "within one working day",
    placeLabel: "Time zone",
    place: `${site.location} · ${site.utcOffset}`,
  },
};

/* ---------------------------------------------------------------------------
 * 9. Footer
 * ------------------------------------------------------------------------- */
export const footer = {
  tagline: "Flutter · Front-end · UI/UX",
  columns: [
    {
      title: "Work",
      links: [
        { label: "Selected work", href: "/#work" },
        { label: "How I work", href: "/#process" },
        // Hidden for launch: Playground.
        // { label: "Playground", href: "/#playground" },
      ],
    },
    {
      title: "About",
      links: [
        { label: "About me", href: "/#about" },
        // Hidden for launch: Kind words.
        // { label: "Kind words", href: "/#testimonials" },
        { label: "Contact", href: "/#contact" },
      ],
    },
  ] satisfies { title: string; links: Link[] }[],
  resume: { label: "View my résumé", hint: "PDF on Google Drive", href: "https://drive.google.com/file/d/18AtqPm4QkKI00OTa-VlHU7LN6ivJ7E9Y/view?usp=sharing" },
  github: { top: "View code on", bottom: "GitHub" },
  emailButton: { top: "Email me at" },
  lastUpdated: "Last updated",
  smallPrint: "Built with Next.js, React Three Fiber and GSAP. The particle portrait is generated from a photo of me.",
  rights: "All rights reserved.",
  /** Shown only when Google Analytics is on (src/lib/analytics.ts). */
  privacy: {
    text: "Visits are counted with Google Analytics. No ads, no cross-site tracking.",
    optOut: "Opt out",
    href: "https://tools.google.com/dlpage/gaoptout",
  },
};

/* ---------------------------------------------------------------------------
 * 10. Interface text outside the sections
 * ------------------------------------------------------------------------- */
export const ui = {
  skip: "Skip to main content",
  /** The logo link's accessible name. */
  home: `${site.name}, home`,
  video: { play: "Play video", pause: "Pause video" },
};

/**
 * Everything above as one object: the English content. The Indonesian
 * version is made from it with the dictionary in site.id.ts (content/locale.ts).
 * Components get the right one from getContent() (content/index.ts).
 */
export const content = { site, socials, nav, hero, proof, work, projects, caseStudyLabels, howIWork, about, playground, testimonials, contact, footer, ui };

export type Content = typeof content;
