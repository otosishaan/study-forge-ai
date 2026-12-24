
import type { Metadata } from "next";
import Link from "next/link";
import GetStartedButton from "../components/GetStartedButton";
import PublicNavbar from "../components/PublicNavbar";

export const metadata: Metadata = {
  title: "Free Student Study Tools, Planner & AI Learning | Study Forge AI",
  description:
    "Study Forge AI helps students organize schoolwork, manage assignments, create study resources and learn more effectively with free student tools.",

  alternates: {
    canonical: "https://study-forge-ai-gamma.vercel.app/",
  },

  openGraph: {
    title: "Study Forge AI | Study Smarter. Achieve More.",
    description:
      "Explore free study tools, homework organization, learning resources and AI-powered learning support in one student platform.",
    url: "https://study-forge-ai-gamma.vercel.app/",
    siteName: "Study Forge AI",
    type: "website",
    locale: "en_CA",
  },
};

const features = [
  {
    icon: "📅",
    title: "Study Planner",
    description:
      "Create daily and weekly schedules to organize assignments, schoolwork and upcoming deadlines.",
    href: "/dashboard/planner",
  },
  {
    icon: "📚",
    title: "Smart Study Guides",
    description:
      "Transform your learning materials into organized study guides and practice quizzes.",
    href: "/study-guides",
  },
  {
    icon: "🧠",
    title: "AI Learning Assistant",
    description:
      "Get help understanding challenging concepts and explore topics with AI assistance.",
    href: "/tutor",
  },
  {
    icon: "📝",
    title: "Notes",
    description:
      "Create, organize and manage your study notes in one convenient place.",
    href: "/notes",
  },
  {
    icon: "🎞️",
    title: "Presentation Slides",
    description:
      "Organize your learning presentations and keep your educational resources together.",
    href: "/slides",
  },
  {
    icon: "🎯",
    title: "Student Dashboard",
    description:
      "Access your learning workspace and manage your academic activities.",
    href: "/dashboard",
  },
];

export default function Home() {
  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <PublicNavbar />

      <section className="sf-container pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <div
          className="inline-flex items-center gap-2 border px-4 py-2 rounded-full text-sm font-semibold mb-8"
          style={{
            backgroundColor: "var(--muted-background)",
            borderColor: "var(--border)",
            color: "var(--primary)",
          }}
        >
          ✦ Your personal AI learning platform
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight max-w-5xl mx-auto">
          Study smarter.
          <span style={{ color: "var(--primary)" }}>
            {" "}Achieve more.
          </span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mt-7 leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Everything you need to organize your schoolwork, understand
          difficult concepts, create study resources and build better
          learning habits — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <GetStartedButton />
          <a href="#features" className="btn-secondary px-8 py-4">
            Explore Features →
          </a>
        </div>

        <p className="text-sm mt-5" style={{ color: "var(--muted)" }}>
          Your learning journey starts with one step.
        </p>

        <div className="mt-20 max-w-5xl mx-auto sf-card p-5 md:p-8 text-left rounded-3xl">
          <div
            className="flex items-center justify-between border-b pb-5"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="text-xs font-bold tracking-widest"
                style={{ color: "var(--muted)" }}
              >
                STUDY FORGE AI
              </p>

              <h2 className="text-xl md:text-2xl font-bold mt-2">
                Your learning workspace
              </h2>

              <p className="text-sm mt-1">
                Everything organized in one place.
              </p>
            </div>

            <div
              className="rounded-2xl p-4 text-2xl"
              style={{
                backgroundColor: "var(--muted-background)",
                color: "var(--primary)",
              }}
            >
              ✦
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {[
              ["📅", "Study Planner", "Organize your schedule"],
              ["📚", "Study Guides", "Prepare for your tests"],
              ["🧠", "AI Tutor", "Understand new concepts"],
              ["📝", "My Notes", "Keep information organized"],
              ["🎞️", "My Slides", "Manage presentations"],
              ["🎯", "My Dashboard", "Access your workspace"],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="rounded-2xl p-5 border"
                style={{
                  backgroundColor: "var(--muted-background)",
                  borderColor: "var(--border)",
                }}
              >
                <span className="text-2xl">{icon}</span>
                <h3 className="font-bold mt-3">{title}</h3>
                <p className="text-sm mt-1">{description}</p>
              </div>
            ))}
          </div>

          <div
            className="mt-6 rounded-2xl p-5"
            style={{
              backgroundColor: "var(--muted-background)",
            }}
          >
            <p className="font-semibold">
              ✨ Everything you need to move forward.
            </p>
            <p className="text-sm mt-1">
              Plan, learn, organize and make progress with Study Forge AI.
            </p>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="py-24 px-6"
        style={{
          backgroundColor: "var(--card)",
          color: "var(--foreground)",
        }}
      >
        <div className="sf-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p
              className="font-semibold text-sm uppercase tracking-widest"
              style={{ color: "var(--primary)" }}
            >
              Everything in one place
            </p>

            <h2 className="text-4xl font-bold mt-4">
              Tools built for better learning.
            </h2>

            <p className="mt-4">
              Discover the tools that help you stay organized,
              understand your subjects and take control of your education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="sf-card hover:border-blue-400 hover:-translate-y-1"
              >
                <div className="text-3xl mb-5">{feature.icon}</div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-relaxed">
                  {feature.description}
                </p>
                <p
                  className="mt-5 text-sm font-semibold"
                  style={{ color: "var(--primary)" }}
                >
                  Explore feature →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "var(--primary)" }}
          >
            About Study Forge AI
          </p>

          <h2 className="text-4xl font-bold mt-4">
            Your education. Your goals. Your future.
          </h2>

          <p className="text-lg mt-6 leading-relaxed">
            Study Forge AI brings planning, organization,
            AI-powered learning and academic resources together
            in one student-focused platform.
          </p>
        </div>
      </section>

      <section id="planner" className="px-6 pb-24">
        <div
          className="max-w-5xl mx-auto rounded-3xl p-10 md:p-16 text-center"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to take control of your learning?
          </h2>

          <p className="text-blue-100 mt-5 text-lg">
            Start organizing your education and building better
            study habits today.
          </p>

          <div className="mt-9 flex justify-center">
            <GetStartedButton />
          </div>

          <p className="mt-8 text-sm text-blue-100">
            Study Forge AI · Version 1.0
          </p>
        </div>
      </section>

      <footer
        className="border-t px-6 py-10"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="sf-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-extrabold text-lg">
                STUDY FORGE{" "}
                <span style={{ color: "var(--primary)" }}>AI</span>
              </h3>
              <p className="text-sm mt-3">
                Built for students. Designed for progress.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-3">Explore</h3>
              <div className="flex flex-col gap-2 text-sm">
                <a href="#features">Features</a>
                <a href="#about">About</a>
                <Link href="/study-guides">Study Guides</Link>
                <Link href="/tutor">AI Tutor</Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-3">Your Account</h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link href="/login">Log In</Link>
                <Link href="/signup">Create Account</Link>
                <Link href="/dashboard">Dashboard</Link>
              </div>
            </div>
          </div>

          <div
            className="border-t mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-sm"
            style={{ borderColor: "var(--border)" }}
          >
            <p>© 2026 Study Forge AI. All rights reserved.</p>
            <p>Built for students. Designed for progress.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
