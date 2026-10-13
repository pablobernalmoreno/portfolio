import type { Project } from "@/data/projects";

export default function ProjectCard({ title, description, tags, href }: Project) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-foreground/10 p-5 transition hover:border-foreground/40"
    >
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm opacity-70">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded-full bg-foreground/10 px-3 py-1 text-xs">
            {t}
          </li>
        ))}
      </ul>
    </a>
  );
}
