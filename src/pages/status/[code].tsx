import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import CodeDetails, { CodeBadge, VendorBadge } from '@/components/CodeDetails';
import CodeExamples from '@/components/CodeExamples';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Seo from '@/components/Seo';
import { CATEGORIES, categoryOf } from '@/assets/categories';
import { COMPARISONS } from '@/assets/comparisons';
import statusCodes from '@/assets/codes-list';
import { AUTHOR, SITE_NAME, SITE_URL } from '@/assets/site';
import { StatusCodeDetails } from '@/types';

interface Props {
    code: StatusCodeDetails;
    related: Pick<StatusCodeDetails, 'code' | 'title'>[];
}

export const getStaticPaths: GetStaticPaths = () => ({
    paths: statusCodes.map(({ code }) => ({ params: { code: String(code) } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
    const code = statusCodes.find((item) => String(item.code) === params?.code);
    if (!code) return { notFound: true };
    const related = statusCodes
        .filter((item) => item !== code && categoryOf(item.code) === categoryOf(code.code))
        .map(({ code, title }) => ({ code, title }));
    return { props: { code, related } };
};

// Whole sentences only, up to the length search engines usually show.
const metaDescription = ({ code, title, description }: StatusCodeDetails) =>
    description.split(/(?<=\.) /).reduce(
        (text, sentence, index) => (index === 0 || text.length + sentence.length < 160 ? `${text} ${sentence}` : text),
        `HTTP ${code} ${title}:`,
    );

export default function StatusCodePage({ code, related }: Props) {
    const name = `${code.code} ${code.title}`;
    const category = CATEGORIES[categoryOf(code.code) - 1];
    const path = `status/${code.code}`;
    const description = metaDescription(code);
    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'TechArticle',
                headline: `HTTP ${name}`,
                description,
                url: SITE_URL + path,
                image: `${SITE_URL}og-image.png`,
                inLanguage: 'en',
                author: { '@type': 'Person', name: AUTHOR.name, jobTitle: AUTHOR.role, url: AUTHOR.url },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
                    { '@type': 'ListItem', position: 2, name, item: SITE_URL + path },
                ],
            },
        ],
    };

    return (
        <>
            <Seo
                title={`${name}: Meaning and ${category.id >= 4 ? 'How to Fix It' : 'Example'}`}
                description={description}
                path={path}
                structuredData={structuredData}
            />
            <Header />
            <main id="main" className="container-page py-6 sm:py-10">
                <div className="mx-auto max-w-4xl">
                    <nav aria-label="Breadcrumb" className="muted text-sm">
                        <Link href="/" className="link inline-block py-2">All status codes</Link> / <span aria-current="page">{code.code}</span>
                    </nav>
                    <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                        <span className="sr-only">HTTP </span>
                        <CodeBadge code={code.code} className="mr-3" />
                        {code.title}
                        <VendorBadge vendor={code.vendor} />
                    </h1>
                    <p className="muted mt-3 text-sm">Type: {category.id}xx {category.name}. {category.summary}</p>
                    <div className="card mt-6 p-4 sm:p-6">
                        <CodeDetails code={code} />
                    </div>
                    {COMPARISONS.filter(({ codes }) => codes.includes(code.code)).map(({ codes }) => (
                        <Link key={codes.join()} href={`/compare/${codes.join('-vs-')}`} prefetch={false} className="link mr-4 mt-3 inline-block py-2">
                            Compare {codes.join(' vs ')}
                        </Link>
                    ))}
                    <h2 className="mt-8 text-xl font-bold">Sample request and response</h2>
                    <CodeExamples code={code} />
                    <h2 className="mt-10 text-xl font-bold">Other {category.id}xx codes</h2>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((item) => (
                            <li key={item.code}>
                                <Link href={`/status/${item.code}`} prefetch={false} className="card flex h-full min-h-12 items-center gap-3 px-3 py-2 text-sm hover:border-blue-600 dark:hover:border-blue-400">
                                    <CodeBadge code={item.code} />
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
            <Footer />
        </>
    );
}
