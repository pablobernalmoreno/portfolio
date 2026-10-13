import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { education, experience, profile, skills } from "@/data/cv";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6">
        <section className="py-24">
          <p className="text-sm opacity-70">Hi, I&apos;m</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight">{profile.name}</h1>
          <p className="mt-4 max-w-xl text-lg opacity-80">{profile.tagline}</p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
          >
            Get in touch
          </a>
        </section>

        <section id="about" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4 opacity-80">{profile.about}</p>
        </section>

        <section id="experience" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">Experience</h2>
          <div className="mt-6 space-y-8">
            {experience.map((j) => (
              <div key={j.role + j.period}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {j.role} · {j.company}
                  </h3>
                  <span className="text-sm opacity-60">{j.period}</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm opacity-80">
                  {j.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">Skills</h2>
          <div className="mt-6 space-y-4">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-semibold">{g.group}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="rounded-full bg-foreground/10 px-3 py-1 text-xs">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">Projects</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </section>

        <section id="education" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">Education</h2>
          <ul className="mt-4 space-y-1 opacity-80">
            {education.map((e) => (
              <li key={e.degree}>
                {e.degree} ({e.year}) — {e.school}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-4 opacity-80">
            Based in {profile.location}. Reach me at{" "}
            <a className="underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>{" "}
            or on{" "}
            <a className="underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            .
          </p>
        </section>
      </main>
      <footer className="border-t border-foreground/10 py-6 text-center text-sm opacity-60">
        © {profile.name}
      </footer>
    </>
  );
}
