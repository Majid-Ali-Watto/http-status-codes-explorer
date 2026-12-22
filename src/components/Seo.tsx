import Head from 'next/head';
import { AUTHOR_LABEL, SITE_NAME, SITE_URL } from '@/assets/site';

interface SeoProps {
    title: string;
    description: string;
    /** Path without a leading slash, e.g. "status/404". */
    path: string;
    structuredData: object;
}

export default function Seo({ title, description, path, structuredData }: SeoProps) {
    const url = SITE_URL + path;
    const image = `${SITE_URL}og-image.png`;
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="author" content={AUTHOR_LABEL} />
            <meta name="robots" content="index, follow, max-image-preview:large" />
            <link rel="canonical" href={url} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={SITE_NAME} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </Head>
    );
}
