"use client";

import Image from "next/image";
import { useState } from "react";

const stats = [
  { label: "Years of legacy", value: "20+", detail: "Supporting curiosity since 2004." },
  { label: "Workshops hosted", value: "50+", detail: "Hands-on sessions for every level." },
  { label: "Student members", value: "400+", detail: "A thriving community of learners." },
];

const featureTabs = [
  {
    id: "learn",
    title: "Learn",
    subtitle: "Workshops that spark ideas",
    description:
      "Experience peer-led sessions on AI, math modeling, and competitive programming. Every workshop is designed to be practical and memorable.",
  },
  {
    id: "build",
    title: "Build",
    subtitle: "Projects and challenges",
    description:
      "Collaborate with others on real-world mini-projects, hackathons, and competitions that balance theory with creativity.",
  },
  {
    id: "grow",
    title: "Grow",
    subtitle: "Events with impact",
    description:
      "Join webinars, guest talks, and community events that connect you to mentors, innovators, and future opportunities.",
  },
];

const upcomingEvents = [
  {
    title: "Tech & Math Fusion",
    date: "May 28, 2026",
    description: "A deep dive into how mathematics drives modern technology and data science.",
  },
  {
    title: "AI Hack Weekend",
    date: "June 12, 2026",
    description: "Build intelligent prototypes, learn from mentors, and pitch your ideas to the community.",
  },
  {
    title: "Creative Code Showcase",
    date: "July 3, 2026",
    description: "Present your projects, celebrate team wins, and get feedback from peers.",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(featureTabs[0].id);
  const activeFeature = featureTabs.find((tab) => tab.id === activeTab) ?? featureTabs[0];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.2),transparent_30%),linear-gradient(180deg,#020617_0%,#050816_100%)]">
        <div className="absolute inset-0 opacity-40 bg-[url('/home/bg.png')] bg-cover bg-center blur-sm" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative z-10 max-w-2xl space-y-8">
            <span className="inline-flex items-center rounded-full bg-violet-500/15 px-4 py-2 text-sm font-medium text-violet-200 ring-1 ring-violet-400/20">
              Official knowledge club of NIT Durgapur
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Explore math, technology, and community with <span className="text-indigo-400">MNTC</span>.
            </h1>
            <p className="max-w-xl text-slate-300 leading-8">
              We build events, workshops, and experiences for students who want to learn, collaborate, and lead in the world of mathematics and technology.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a href="#about" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-gradient-to-l">
                About MNTC
              </a>
              <a href="#events" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400/40 hover:bg-white/10">
                See events
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-12 flex w-full max-w-2xl justify-center lg:mt-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 shadow-2xl shadow-black/30">
              <Image src="/home/rocket.png" alt="Rocket" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/95 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950/80 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/10">
                <p className="text-sm uppercase tracking-[0.24em] text-violet-300/80">{item.label}</p>
                <p className="mt-4 text-4xl font-extrabold text-white">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden px-6 py-20 text-slate-100 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-200 ring-1 ring-violet-400/20">
              <span className="h-2 w-2 rounded-full bg-violet-300" /> Why we exist
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Who are we and why we do it?
            </h2>
            <p className="max-w-xl text-slate-300 leading-8">
              MNTC is the student community at NIT Durgapur where math and technology meet. We host sessions, projects, and events that help students sharpen their skills, discover new paths, and grow together.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {featureTabs.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveTab(feature.id)}
                  className={`rounded-3xl border px-4 py-3 text-left transition ${
                    activeTab === feature.id
                      ? "border-violet-300/60 bg-violet-500/10 text-white shadow-lg shadow-violet-500/10"
                      : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-violet-400/30 hover:bg-white/5"
                  }`}
                >
                  <p className="text-sm uppercase tracking-[0.24em] text-violet-200/80">{feature.title}</p>
                  <p className="mt-2 font-semibold text-white">{feature.subtitle}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300/80">Selected focus</p>
            <h3 className="mt-4 text-3xl font-bold text-white">{activeFeature.title}</h3>
            <p className="mt-4 leading-8 text-slate-300">{activeFeature.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#events" className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5">
                Explore events
              </a>
              <a href="#join" className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400/40 hover:bg-white/5">
                Join the club
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="border-t border-white/10 bg-slate-950/80 px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300/80">Upcoming experiences</p>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Fresh events just ahead</h2>
            </div>
            <p className="max-w-xl text-slate-400 leading-7">
              Join the next wave of hands-on workshops, challenge weekends, and community showcases built for students like you.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <article key={event.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/10">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.24em] text-violet-200/70">{event.date}</p>
                  <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-violet-200">Live</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{event.title}</h3>
                <p className="mt-4 text-slate-300 leading-7">{event.description}</p>
                <a href="#join" className="mt-6 inline-flex items-center text-sm font-semibold text-violet-300 transition hover:text-violet-100">
                  Reserve your seat →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="relative overflow-hidden px-6 py-20 text-slate-100 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300/80">Ready to grow?</p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Become part of a community that learns and leads.</h2>
            <p className="max-w-xl text-slate-300 leading-8">
              Sign up for early announcements, upcoming event reminders, and member-only sessions that help you stay ahead.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="inline-flex items-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5">
                Sign up now
              </a>
              <a href="#about" className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400/40 hover:bg-white/10">
                Learn more
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-6 shadow-inner shadow-white/5">
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300/80">Member spotlight</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">“The best place to try new ideas and meet collaborators.”</h3>
              <p className="mt-4 text-slate-300 leading-7">
                From problem-solving sessions to club projects, MNTC gave me the confidence to take on new technical challenges every week.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
