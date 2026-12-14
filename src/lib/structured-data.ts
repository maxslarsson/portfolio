import type { CollectionEntry } from "astro:content"
import type {
  BreadcrumbList,
  Graph,
  Person,
  ProfilePage,
  SoftwareSourceCode,
  TechArticle,
  Thing,
  WebSite,
} from "schema-dts"
import { SITE, SOCIALS } from "@/consts"

const url = (path: string) => new URL(path, import.meta.env.SITE).href

const WEBSITE_ID = url("/#website")
const PERSON_ID = url("/#person")

const HOME = { name: "Home", path: "/" }
const PROJECTS = { name: "Projects", path: "/projects/" }

function graph(...nodes: Thing[]): Graph {
  return { "@context": "https://schema.org", "@graph": nodes }
}

function breadcrumbs(...crumbs: { name: string; path: string }[]): BreadcrumbList {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: url(path),
    })),
  }
}

export function homeGraph(): Graph {
  const website: WebSite = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: url("/"),
    name: SITE.title,
    alternateName: new URL(import.meta.env.SITE).hostname,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  }
  const profile: ProfilePage = {
    "@type": "ProfilePage",
    "@id": url("/#webpage"),
    url: url("/"),
    name: SITE.title,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  }
  const person: Person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.title,
    url: url("/"),
    description: SITE.description,
    email: SOCIALS.find(({ href }) => href.startsWith("mailto:"))?.href,
    sameAs: SOCIALS.filter(({ href }) => href.startsWith("https://")).map(({ href }) => href),
    affiliation: { "@type": "CollegeOrUniversity", name: "Cornell University" },
    worksFor: { "@type": "Organization", name: "Anduril Industries", url: "https://www.anduril.com" },
    knowsAbout: ["C++", "Rust", "Python", "Nix", "Embedded software", "Flight software", "Compilers"],
  }
  return graph(website, profile, person)
}

export function projectsGraph(): Graph {
  return graph(breadcrumbs(HOME, PROJECTS))
}

export function projectGraph({ id, data }: CollectionEntry<"projects">, description: string): Graph {
  const page = url(`/projects/${id}/`)
  const code: SoftwareSourceCode[] = data.repoUrl
    ? [{ "@type": "SoftwareSourceCode", "@id": `${page}#code`, name: data.title, codeRepository: data.repoUrl }]
    : []
  const article: TechArticle = {
    "@type": "TechArticle",
    "@id": `${page}#article`,
    url: page,
    mainEntityOfPage: page,
    headline: data.title,
    description,
    inLanguage: "en",
    author: { "@type": "Person", "@id": PERSON_ID, name: SITE.title, url: url("/") },
    isPartOf: { "@id": WEBSITE_ID },
    about: data.repoUrl ? { "@id": `${page}#code` } : undefined,
  }
  return graph(article, ...code, breadcrumbs(HOME, PROJECTS, { name: data.title, path: `/projects/${id}/` }))
}
