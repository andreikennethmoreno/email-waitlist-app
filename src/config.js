const config = {
  app: {
    name: "ReadPrint",
    tagline: "Discover your Reading Fingerprint.",
    description:
      "The first reading tracker that mirrors who you are. Join the private beta and get early access.",
    copyright: "\u00a9 2026 ReadPrint. All rights reserved.",
  },

  colors: {
    primary: "#F5C518",
    primaryHover: "#DAA520",
    darkBg: "#111111",
    lightBg: "#f3f4f6",
  },

  email: {
    placeholder: "Enter your email",
    buttonText: "Get Early Access",
    successMessage: "You're on the list! We'll let you know when we launch.",
    trustText: "No spam, ever. Your data stays on your phone.",
  },

  social: [
    { name: "Twitter/X", url: "https://x.com/KennOnirom" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/andrei-kenneth-moreno-350a72300/",
    },
    { name: "YouTube", url: "https://www.youtube.com/@KennOnirom" },
    { name: "GitHub", url: "https://github.com/andreikennethmoreno" },
  ],

  features: [
    {
      title: "Native Reader + Scan for Books",
      description: "Read EPUBs/PDFs in-app and scan your device for files.",
      milestone: "M1",
    },
    {
      title: "Library + Metadata",
      description: "Beautiful library with covers, genres, and page counts.",
      milestone: "M2",
    },
    {
      title: "Recommendation Engine",
      description: "Smart recommendations from your seed books.",
      milestone: "M3",
    },
    {
      title: "Reading Fingerprint v1",
      description: "Stats-based reading personality profile.",
      milestone: "M4",
    },
    {
      title: "Local AI Integration",
      description: "On-device AI for deeper insights, 100% private.",
      milestone: "M5",
    },
    {
      title: "Share Card + Viral Loop",
      description: "Share your fingerprint card on social media.",
      milestone: "M6",
    },
    {
      title: "Habit Tracker + Reading Sessions",
      description: "Streaks, daily goals, and session history.",
      milestone: "M7",
    },
    {
      title: "Polish, Onboarding & Launch Prep",
      description: "Full onboarding flow and launch readiness.",
      milestone: "M8",
    },
  ],

  tabletUI: {
    libraryTitle: "Your Library",
    quickActions: ["Currently Reading", "Recommendations", "Insights"],
    recentUpdates: [
      "Finished: Project Hail Mary",
      "New Insight: Your pace is 15% faster this month",
      "Started: The Midnight Library",
    ],
  },
};

export default config
