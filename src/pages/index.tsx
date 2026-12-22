import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Header from "@/components/Header";
import { CodeBadge } from "@/components/CodeDetails";
import CodeList, { Category, Source, SOURCES } from "@/components/CodeList";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { CATEGORIES, categoryOf } from "@/assets/categories";
import { COMPARISONS } from "@/assets/comparisons";
import statusCodes from "@/assets/codes-list";
import { FAQ } from "@/assets/faq";
import { AUTHOR, IANA_REGISTRY_URL, SITE_NAME, SITE_URL } from "@/assets/site";
import { matchesQuery } from "@/utils/matchesQuery";

const OFFICIAL_COUNT = statusCodes.filter(({ vendor }) => !vendor).length;
const DESCRIPTION = `Learn what every HTTP status code means in simple English. See examples and fixes for ${statusCodes.length} codes, and download the list as a PDF.`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      description: DESCRIPTION,
      url: SITE_URL,
      inLanguage: "en",
      author: { "@type": "Person", name: AUTHOR.name, jobTitle: AUTHOR.role, url: AUTHOR.url },
    },
    {
      "@type": "ItemList",
      name: "HTTP status codes",
      numberOfItems: statusCodes.length,
      itemListElement: statusCodes.map(({ code, title }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${code} ${title}`,
        url: `${SITE_URL}status/${code}`,
      })),
    },
  ],
};

export default function Home() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category>("all")
  const [source, setSource] = useState<Source>("all")
  const router = useRouter()
  const [restored, setRestored] = useState(false)

  // The static HTML has no query string, so read it once the router is ready.
  useEffect(() => {
    if (!router.isReady || restored) return
    const { q, class: type, source: from } = router.query
    if (typeof q === "string") setQuery(q)
    if (CATEGORIES.some(({ id }) => String(id) === type)) setCategory(Number(type))
    const saved = SOURCES.find(({ value }) => value === from)
    if (saved) setSource(saved.value)
    setRestored(true)
  }, [router.isReady, router.query, restored])

  // Keep the address shareable.
  useEffect(() => {
    if (!restored) return
    const params = new URLSearchParams()
    if (query) params.set("q", query)
    if (category !== "all") params.set("class", String(category))
    if (source !== "all") params.set("source", source)
    const url = params.size ? `/?${params}` : "/"
    if (url !== router.asPath.split("#")[0]) router.replace(url + window.location.hash, undefined, { shallow: true, scroll: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category, source, restored])

  const filteredCode = useMemo(() => statusCodes.filter((code) =>
    (category === "all" || categoryOf(code.code) === category) &&
    (source === "all" || (source === "unofficial") === Boolean(code.vendor)) && matchesQuery(code, query)
  ), [query, category, source])
  return (
    <>
      <Seo title="HTTP Status Codes List: Meanings, Examples and Fixes" description={DESCRIPTION} path="" structuredData={structuredData} />
      <Header />
      <main id="main" className="container-page py-8 sm:py-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">HTTP Status Codes List</h1>
        <p className="muted mt-3 max-w-prose text-base leading-relaxed sm:text-lg">
          When you open a page or call an API, the server answers with a three-digit number. This number is the HTTP
          status code, and it tells you if the request worked. Here are {statusCodes.length} codes in simple English
          ({OFFICIAL_COUNT} official and {statusCodes.length - OFFICIAL_COUNT} unofficial, used by tools such as nginx and Cloudflare),
          with examples and tips. The first digit shows the type:
        </p>
        <p className="muted mt-2">
          Explore more in the official{" "}
          <a href={IANA_REGISTRY_URL} target="_blank" rel="noopener noreferrer" className="link">IANA HTTP Status Code Registry</a>.
        </p>
        <ul className="mb-6 mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map(({ id, name, summary }) => (
            <li key={id} className="card flex flex-col items-start gap-2 p-3 text-sm">
              <CodeBadge code={id * 100} label={`${id}xx`} />
              <p><strong className="block font-semibold">{name}</strong> <span className="muted">{summary}</span></p>
            </li>
          ))}
        </ul>
        <CodeList filteredCode={filteredCode} query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} source={source} onSourceChange={setSource} />
        <section aria-labelledby="compare" className="mt-16">
          <h2 id="compare" className="text-2xl font-bold tracking-tight">Compare similar codes</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {COMPARISONS.map(({ codes }) => (
              <li key={codes.join()}>
                <Link href={`/compare/${codes.join("-vs-")}`} prefetch={false} className="card flex min-h-12 items-center justify-center font-semibold hover:border-blue-600 dark:hover:border-blue-400">
                  {codes.join(" vs ")}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="faq" className="mt-16">
          <h2 id="faq" className="text-2xl font-bold tracking-tight">Common questions</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {FAQ.map(({ question, answer }) => (
              <div key={question} className="card p-4 sm:p-5">
                <h3 className="font-semibold">{question}</h3>
                <p className="muted mt-2 leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
