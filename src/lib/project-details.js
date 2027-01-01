import { enterpriseTitles } from "@/lib/data";

// Editorial case studies grounded in the portfolio and Andrei's confirmed project scope.
// No fabricated outcome metrics or private employer data.
export const projectDetails = {
  Sliver: {
    problem: "The Galaxy Z Flip cover screen is useful for quick interactions, but I wanted faster access to my apps without replacing my preferred inner-screen launcher.",
    contribution: "I created and iterate on Sliver as an independent Android product, designing the cover experience and implementing Favorites, alphabet scrubbing, configurable clocks, themes and Now Bar.",
    technical: "Sliver uses native Android and Java. Direct Cover is an opt-in display-specific experience; App Widgets and RemoteViews support the alternative Samsung cover-widget route. The inner-screen launcher is independent. Samsung's cover-display restrictions determine which third-party apps can open while the phone is folded.",
    outcome: "An open-source project with public releases that I use and refine on my own phone.",
  },
  "Starpay App": {
    problem: "A digital wallet needs transaction and account flows that are clear and dependable across both mobile platforms.",
    contribution: "I work on native iOS and Android features, including payment and transaction flows, account upgrades, authentication and interface refinements.",
    technical: "I work across Swift, SwiftUI and UIKit on iOS, and Kotlin, Java and Jetpack Compose on Android, integrating wallet flows such as Instapay with existing product systems.",
    outcome: "Contributions to the production Starpay wallet across iOS and Android, as part of the mobile engineering team.",
  },
  [enterpriseTitles.requests]: {
    problem: "Company-wide paper-based requests needed a digital workflow that makes approvals and request status easier to track.",
    contribution: "I built the platform from scratch, including ticket management, multi-level approvals, role-based access, notifications and views for tracking request status and SLAs.",
    technical: "Next.js and shadcn/ui for the web experience; Go, Gin and PostgreSQL for the backend; JWT authentication and WebSockets for access and real-time updates.",
    outcome: "An enterprise platform that replaces paper requests with a digital approval workflow. The portfolio preview is recreated with fictional data.",
  },
  [enterpriseTitles.assets]: {
    problem: "Asset information spans multiple teams and categories, with IT and Finance responsible for different details.",
    contribution: "I took end-to-end ownership of the system. I implemented role-based access, activity tracking and a dashboard for hardware, software and other assets.",
    technical: "New asset registrations notify relevant teams to complete their respective information; generated QR codes let employees look up asset details.",
    outcome: "A company-wide asset and inventory platform with coordinated information collection and employee asset lookup. The preview uses fictional data.",
  },
  "Starpay Website (Revamp)": {
    problem: "The corporate website relied on a legacy WordPress implementation.",
    contribution: "I rebuilt the corporate website in Next.js, replacing the earlier WordPress site with a modern web implementation.",
    technical: "Next.js, React and Tailwind CSS for the website, with Vercel for deployment.",
    outcome: "A maintainable web stack with lower hosting and maintenance overhead, replacing the legacy CMS.",
  },
  "Planning Poker": {
    problem: "Sprint estimation benefits from a shared room where team members vote separately and reveal estimates together.",
    contribution: "I led development of a real-time estimation tool with rooms, simultaneous voting and synchronized reveal.",
    technical: "Next.js, React and TypeScript for the interface; Zustand for state, Ably for live synchronization and Upstash Redis for shared data.",
    outcome: "A published web tool with a public source repository and a live site.",
  },
  "OnYou (with Tolstoy)": {
    problem: "Personalized recommendations and digital wardrobe management need an experience that connects product data and user-facing interactions.",
    contribution: "I contributed across frontend and backend development, API integration and user experience enhancements.",
    technical: "React and Node.js alongside AWS and Cube Cloud, as part of the product's existing stack.",
    outcome: "Contributions to the OnYou product during my full-stack engineering role at Tolstoy.",
  },
};
