
import Image from "next/image";
import GetStartedButton from "../components/GetStartedButton";

export default function Home() {
  const features = [
    ["📅", "Study Planner", "Create daily and weekly schedules and organize upcoming schoolwork."],
    ["📚", "Smart Study Guides", "Turn your learning materials into organized study resources."],
    ["🧠", "AI Learning Assistant", "Get help understanding difficult concepts and topics."],
    ["🎯", "Goal Tracker", "Set academic goals and keep track of your progress."],
    ["⏱️", "Focus Timer", "Build productive study sessions and healthy study routines."],
    ["📊", "Progress Tracker", "See completed tasks and monitor your learning journey."]
  ];

  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Navigation */}
      <nav className="sf-container flex items-center justify-between py-5">
        <div className="flex items-center gap-3">
          <Image
            src="/study-forge-logo.png"
            alt="Study Forge AI Logo"
            width={64}
            height={64}
            className="object-contain"
            priority
          />
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Study Forge <span className="text-blue-600">AI</span>
          </span>
        </div>

        <div
          className="hidden md:flex items-center gap-8 text-sm font-medium"
          style={{ color: "var(--muted)" }}
        >
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#planner" className="hover:text-blue-600">Study Planner</a>
        </div>

        <GetStartedButton />
      </nav>

      {/* Hero */}
      <section className="sf-container pt-24 pb-28 text-center">
        <div
          className="inline-flex items-center gap-2 border px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{
            backgroundColor: "var(--muted-background)",
            borderColor: "var(--border)",
            color: "var(--primary)",
          }}
        >
          ✦ Your personal AI learning platform
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight max-w-4xl mx-auto">
          Turn your potential into
          <span className="text-blue-600"> progress.</span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mt-7 leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Organize your schoolwork, build better study habits,
          understand difficult topics and take control of your learning
          with Study Forge AI.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <GetStartedButton />

          <a href="#features" className="btn-secondary px-8 py-4">
            Discover Features
          </a>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-20 max-w-4xl mx-auto sf-card p-5 md:p-8 text-left rounded-3xl shadow-xl">
          <div
            className="flex items-center justify-between border-b pb-5"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="text-sm"
                style={{ color: "var(--muted)" }}
              >
                YOUR LEARNING SPACE
              </p>
              <h2 className="text-xl font-bold mt-1">
                Welcome to your dashboard
              </h2>
            </div>

            <div
              className="rounded-xl p-3 text-xl"
              style={{
                backgroundColor: "var(--muted-background)",
                color: "var(--primary)",
              }}
            >
              ✦
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div
              className="rounded-2xl p-5"
              style={{ backgroundColor: "var(--muted-background)" }}
            >
              <p className="text-sm text-blue-600 font-medium">Study Planner</p>
              <p className="text-2xl font-bold mt-3">Plan ahead</p>
              <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Organize your schedule.
              </p>
            </div>

            <div
              className="rounded-2xl p-5"
              style={{ backgroundColor: "var(--muted-background)" }}
            >
              <p className="text-sm text-purple-600 font-medium">My Subjects</p>
              <p className="text-2xl font-bold mt-3">Stay organized</p>
              <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Keep learning materials together.
              </p>
            </div>

            <div
              className="rounded-2xl p-5"
              style={{ backgroundColor: "var(--muted-background)" }}
            >
              <p className="text-sm text-emerald-600 font-medium">My Progress</p>
              <p className="text-2xl font-bold mt-3">Keep growing</p>
              <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Follow your achievements.
              </p>
            </div>
          </div>

          <div
            className="mt-6 rounded-2xl p-5"
            style={{ backgroundColor: "var(--muted-background)" }}
          >
            <p className="font-semibold">
              Your learning journey starts here.
            </p>
            <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
              A smarter way to organize, understand and manage your education.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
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
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
              Everything in one place
            </p>
            <h2 className="text-4xl font-bold mt-4">
              Built for better learning.
            </h2>
            <p className="mt-4" style={{ color: "var(--muted)" }}>
              Everything students need to organize their school life
              and improve their learning experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map(([icon, title, description]) => (
              <div key={title} className="sf-card hover:border-blue-200">
                <div className="text-3xl mb-5">{icon}</div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p
                  className="mt-3 leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6" id="about">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold">
            Your education. Your goals. Your future.
          </h2>
          <p
            className="text-lg mt-6 leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            Study Forge AI is being built to bring planning, organization,
            AI-powered learning and academic progress together in one
            student-focused platform.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section id="planner" className="px-6 pb-24">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-4xl font-bold text-white">
            Ready to take control of your learning?
          </h2>
          <p className="text-blue-100 mt-5 text-lg">
            Your journey towards smarter studying starts here.
          </p>
          <p className="mt-8 text-sm text-blue-100">
            Study Forge AI · Version 1.0
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t px-6 py-8"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="sf-container flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-bold" style={{ color: "var(--foreground)" }}>
            Study Forge <span className="text-blue-600">AI</span>
          </p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Built for students. Designed for progress.
          </p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            © 2026 Study Forge AI
          </p>
        </div>
      </footer>
    </main>
  );
}
