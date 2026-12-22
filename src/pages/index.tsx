import { useMemo, useState } from "react";
import Header from "@/components/Header";
import { CodeBadge } from "@/components/CodeDetails";
import CodeList, { Category } from "@/components/CodeList";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { CATEGORIES, categoryOf } from "@/assets/categories";
import statusCodes from "@/assets/codes-list";
import { FAQ } from "@/assets/faq";
import { AUTHOR, SITE_NAME, SITE_URL } from "@/assets/site";
import { matchesQuery } from "@/utils/matchesQuery";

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
  const filteredCode = useMemo(() => statusCodes.filter((code) =>
    (category === "all" || categoryOf(code.code) === category) && matchesQuery(code, query)
  ), [query, category])
  return (
    <>
      <Seo title="HTTP Status Codes List: Meanings, Examples and Fixes" description={DESCRIPTION} path="" structuredData={structuredData} />
      <Header />
      <main id="main" className="container-page py-8 sm:py-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">HTTP Status Codes List</h1>
        <p className="muted mt-3 max-w-prose text-base leading-relaxed sm:text-lg">
          When you open a page or call an API, the server answers with a three-digit number. This number is the HTTP
          status code, and it tells you if the request worked. Here are {statusCodes.length} codes in simple English,
          with examples and tips. The first digit shows the type:
        </p>
        <ul className="mb-6 mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map(({ id, name, summary }) => (
            <li key={id} className="card flex flex-col items-start gap-2 p-3 text-sm">
              <CodeBadge code={id * 100} label={`${id}xx`} />
              <p><strong className="block font-semibold">{name}</strong> <span className="muted">{summary}</span></p>
            </li>
          ))}
        </ul>
        <CodeList filteredCode={filteredCode} query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} />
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
