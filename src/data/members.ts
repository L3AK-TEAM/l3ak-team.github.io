/** Highest first: the order the team page groups by. */
export const RANKS = ["admin", "ll-admin", "grandmaster", "member"] as const;
export type Rank = (typeof RANKS)[number];

/** How each rank reads in headings and the shell; the keys stay slug-safe for ids. */
export const RANK_LABELS: Record<Rank, string> = {
  admin: "admin",
  "ll-admin": "little l3ak admin",
  grandmaster: "grandmaster",
  member: "member",
};

/** Rendered as plain-text labels, in this order, so no icon set is needed. */
export const LINK_KINDS = {
  github: "github",
  site: "site",
  medium: "medium",
} as const;
export type LinkKind = keyof typeof LINK_KINDS;

export interface Member {
  handle: string;
  rank: Rank;
  /** Categories they play, e.g. "crypto", "pwn". */
  focus: string[];
  bio?: string;
  /** A file in src/assets/pfp/. Without one, the team page draws randomart. */
  pfp?: string;
  links: Partial<Record<LinkKind, string>>;
}

// TODO: links. Every href below is a placeholder.
export const MEMBERS: Member[] = [
  { handle: "Suvoni", rank: "admin", focus: ["crypto", "hardware"], bio: "Number theory detective and hardware aficionado. Reads textbooks for fun. Possibly the reincarnation of Shakespeare.", pfp: "suvoni.png", links: { github: "https://github.com/suvoni" } },
  { handle: "0x157", rank: "admin", focus: ["forensics", "misc"], bio: "Box inspector and BTLO enjoyer, forced to solve the sanity check every CTF.", links: { github: "https://github.com/0x157" } },
  { handle: "Matthias", rank: "admin", focus: ["crypto", "misc"], bio: "Solves just about anything. One weakness: installing sagemath.", links: { github: "https://github.com/0x-Matthias" } },
  { handle: "Atzr", rank: "admin", focus: ["pwn", "rev"], bio: "Full-stack in the literal sense: x86-TSO up through the VDOM. On the hunt for 100% stability in AFL.", pfp: "atzr.png", links: { github: "https://github.com/dylanmiddendorf" } },
  { handle: "Purple", rank: "admin", focus: ["osint"], bio: "LL3ak founder.", pfp: "purple.png", links: {} },
  { handle: "S1mple", rank: "admin", focus: ["crypto", "web"], bio: "Crypto is the canvas, web is the stage.", links: { github: "https://github.com/Yazan03" } },
  { handle: "0x8366", rank: "admin", focus: ["osint"], bio: "A cat whose geolocation prowess is akin to the dark powers of witchcraft.",  pfp: "onyxcinder.png", links: { github: "https://github.com/0x8366" } },
  { handle: "FªustHªcks", rank: "ll-admin", focus: ["forensics", "web"], bio: "3 DPRK members in a trench coat. DE&TH comes for all hackers.", links: {} },

  { handle: "gromji", rank: "grandmaster", focus: ["crypto", "pwn", "rev", "blockchain"], bio: "Crypto, pwn, rev, blockchain. Name it, he can solve it.", links: {} },
  { handle: "rabbitsthecat", rank: "grandmaster", focus: ["crypto", "rev"], bio: "Smart contract hacker and competitive programmer. A cat that is also a rabbit, by quantum superposition.", links: { github: "https://github.com/kennyhow" } },
  { handle: "minyawy", rank: "grandmaster", focus: ["crypto", "osint", "web"], bio: "Can escape sandboxes, firewalls, and containers. Still can't exit Vim.", links: {} },
  { handle: "0x1622", rank: "grandmaster", focus: ["rev", "web", "misc"], bio: "anti anti-ai expert", links: { site: "https://5hriram.com/" } },
  { handle: "0xFr3nzy", rank: "member", focus: ["osint", "web"], links: {} },
  { handle: "__fastcall", rank: "member", focus: ["rev"], links: {} },
  { handle: "Andyrew", rank: "member", focus: ["crypto", "forensics", "rev"], links: {} },
  { handle: "aseng", rank: "member", focus: ["forensics", "rev"], links: {} },
  { handle: "nhoktiger12", rank: "member", focus: ["forensics"], links: {} },
  { handle: "modulefarmer", rank: "member", focus: ["forensics", "osint"], links: {} },
  { handle: "nullptr", rank: "member", focus: ["crypto"], links: {} },
  { handle: "xhalyl", rank: "member", focus: ["web"], links: {} },
  { handle: "0wl", rank: "member", focus: ["crypto", "osint", "rev"], links: {} },
  { handle: "0xhashiman", rank: "member", focus: ["blockchain", "crypto"], links: {} },
  { handle: "brew", rank: "member", focus: ["pwn", "rev"], links: {} },
  { handle: "CEA", rank: "member", focus: ["web"], links: {} },
  { handle: "d3cryptor.dll", rank: "member", focus: ["osint", "pwn"], links: {} },
  { handle: "daffainf", rank: "member", focus: ["crypto", "pwn", "rev", "web"], links: {} },
  { handle: "aresinheaven", rank: "member", focus: ["crypto", "blockchain"], bio: "pen paper and nfak 🌹", links: {} },
  { handle: "Qurti", rank: "member", focus: ["web", "ad", "forensics"], bio: "Finnish, loves cybersec especially red teaming, malware analysis, pentesting and cats!",  pfp: "qurti.png", links: { site: "https://qurtisweb.pages.dev/", medium: "https://purpleware.medium.com/" } },
];

/** The one-word label the shell's `members` prints: staff by rank, everyone else by focus. */
export function roleLabel(m: Member): string {
  return m.rank === "member" ? m.focus.join(", ") : RANK_LABELS[m.rank];
}

/** Links in `LINK_KINDS` order, dropping the ones a member has not set. */
export function memberLinks(m: Member): { kind: LinkKind; label: string; href: string }[] {
  return (Object.keys(LINK_KINDS) as LinkKind[]).flatMap((kind) =>
    m.links[kind] ? [{ kind, label: LINK_KINDS[kind], href: m.links[kind]! }] : [],
  );
}
