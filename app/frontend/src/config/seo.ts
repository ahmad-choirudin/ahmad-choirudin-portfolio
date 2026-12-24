import { projects, type Project } from "../data/projects.ts";

export const SITE_URL = "https://www.ahmadchoirudin.my.id";
export const SITE_NAME = "Ahmad Choirudin";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const PERSON_JOB_TITLE = "Independent Digital Professional";
export const PERSON_DESCRIPTION =
  "Independent digital professional from Indonesia working across Web3, frontend development, community operations, and AI data.";

export const LOCALES = ["en", "id", "zh", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
const PREFIX = /^\/(id|zh|ar)(?=\/|$)/;
export const localeOf = (pathname: string) => pathname.match(PREFIX)?.[1] as Locale | undefined;
export const stripLang = (pathname: string) => pathname.replace(PREFIX, "") || "/";
export const localePath = (l: Locale, path: string) => (l === "en" ? path : path === "/" ? `/${l}` : `/${l}${path}`);

export type RoutePath = "/" | "/work" | "/about" | "/credentials" | "/contact" | "/privacy" | "/terms";

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  label: string;
  priority: string;
  changefreq: "weekly" | "monthly" | "yearly";
  faq?: boolean;
  crumbs?: { name: string; path: string }[];
};

export const routes: Record<RoutePath, RouteMeta> = {
  "/": {
    path: "/",
    title: "Ahmad Choirudin — Web3, Frontend, Community & AI",
    description:
      "Ahmad Choirudin — independent digital professional from Indonesia working across Web3, frontend, community, and AI data.",
    label: "Home",
    priority: "1.0",
    changefreq: "monthly",
  },
  "/work": {
    path: "/work",
    title: "Work — Ahmad Choirudin",
    description:
      "Selected projects by Ahmad Choirudin across Web3 research, frontend development, and digital products.",
    label: "Work",
    priority: "0.8",
    changefreq: "monthly",
  },
  "/about": {
    path: "/about",
    title: "About & Experience — Ahmad Choirudin",
    description:
      "Experience, expertise, and working process of Ahmad Choirudin across Web3, AI data, community operations, and frontend development.",
    label: "Experience",
    priority: "0.8",
    changefreq: "monthly",
  },
  "/credentials": {
    path: "/credentials",
    title: "Credentials — Ahmad Choirudin",
    description:
      "Blockchain certificates earned by Ahmad Choirudin from Avalanche Academy, Rise In, and Starknet.",
    label: "Credentials",
    priority: "0.6",
    changefreq: "yearly",
  },
  "/contact": {
    path: "/contact",
    title: "Contact — Ahmad Choirudin",
    description: "Get in touch with Ahmad Choirudin for remote work, collaborations, or questions.",
    label: "Contact",
    priority: "0.6",
    changefreq: "yearly",
    faq: true,
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy — Ahmad Choirudin",
    description: "How this website handles your information.",
    label: "Privacy",
    priority: "0.3",
    changefreq: "yearly",
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Use — Ahmad Choirudin",
    description: "Terms for using this website.",
    label: "Terms",
    priority: "0.3",
    changefreq: "yearly",
  },
};


const clip = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${space > 100 ? cut.slice(0, space) : cut}…`;
};

export const projectPath = (p: Project) => `/work/${p.slug}`;

export const projectMeta = (p: Project, tr: (key: string) => string = (k) => k): RouteMeta => ({
  path: projectPath(p),
  title: `${tr(p.title)} — ${tr("Case Study")} | ${SITE_NAME}`,
  description: clip(tr(p.text)),
  label: p.title,
  priority: "0.7",
  changefreq: "monthly",
  crumbs: [{ name: "Work", path: "/work" }],
});

export const projectRoutes = (): RouteMeta[] => projects.map((p) => projectMeta(p));
