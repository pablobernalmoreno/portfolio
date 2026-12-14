export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "MangaBerns",
    description:
      "Personal tracker for manga and webcomics: a private shelf of ongoing reads with covers, synopses and direct links to new chapters.",
    tags: ["Next.js", "Auth"],
    href: "https://mangaberns.vercel.app/",
  },
  {
    title: "Teseracto",
    description:
      "Finance management app for community groups and clubs: ledgers, transactions and a dashboard to visualize spending patterns.",
    tags: ["Dashboard", "Auth", "Finance"],
    href: "https://teseracto.vercel.app/",
  },
  {
    title: "My Poke App",
    description:
      "Pokémon browser with a catalog of 1,351 entries, partial-name search, official artwork and favorites, powered by PokeAPI.",
    tags: ["React", "REST API", "PokeAPI"],
    href: "https://my-poke-app-livid.vercel.app/",
  },
  {
    title: "Máquinas",
    description:
      "Daily delivery log that replaces a spreadsheet: fills in quantities from pasted messages, with a monthly grid and sales, cost and profit summaries.",
    tags: ["Next.js", "Supabase", "Auth"],
    href: "https://maquinas-ochre.vercel.app/",
  },
];
