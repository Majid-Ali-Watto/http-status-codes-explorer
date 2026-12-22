import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import CodeDetails, { CodeBadge } from '@/components/CodeDetails';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Seo from '@/components/Seo';
import { COMPARISONS } from '@/assets/comparisons';
import statusCodes from '@/assets/codes-list';
import { SITE_URL } from '@/assets/site';
import type { StatusCodeDetails } from '@/types';

interface Props {
    codes: StatusCodeDetails[];
    difference: string;
}

const slugOf = (codes: number[]) => codes.join('-vs-');

export const getStaticPaths: GetStaticPaths = () => ({
    paths: COMPARISONS.map(({ codes }) => ({ params: { slug: slugOf(codes) } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
    const found = COMPARISONS.find(({ codes }) => slugOf(codes) === params?.slug);
    if (!found) return { notFound: true };
    const codes = found.codes.map((number) => statusCodes.find(({ code }) => code === number)!);
    return { props: { codes, difference: found.difference } };
};

export default function ComparePage({ codes, difference }: Props) {
    const name = codes.map(({ code }) => code).join(' vs ');
    const path = `compare/${slugOf(codes.map(({ code }) => code))}`;
    return (
        <>
            <Seo
                title={`${name}: What Is the Difference?`}
                description={difference}
                path={path}
                structuredData={{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: `HTTP ${name}`, description: difference, url: SITE_URL + path }}
            />
            <Header />
            <main id="main" className="container-page py-6 sm:py-10">
                <nav aria-label="Breadcrumb" className="muted text-sm">
                    <Link href="/" className="link inline-block py-2">All status codes</Link> / <span aria-current="page">{name}</span>
                </nav>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">HTTP {name}</h1>
                <p className="mt-3 max-w-prose leading-relaxed sm:text-lg">{difference}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {codes.map((code) => (
                        <section key={code.code} className="card p-4 sm:p-5">
                            <h2 className="mb-3 text-lg font-semibold">
                                <CodeBadge code={code.code} className="mr-2" />
                                {code.title}
                            </h2>
                            <CodeDetails code={code} />
                            <Link href={`/status/${code.code}`} className="link mt-2 inline-block py-2 text-sm">Open the {code.code} page</Link>
                        </section>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
