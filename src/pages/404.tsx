import Head from 'next/head';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function NotFound() {
    return (
        <>
            <Head>
                <title>404 Not Found</title>
                <meta name="robots" content="noindex" />
            </Head>
            <Header />
            <main id="main" className="container-page py-16 text-center sm:py-24">
                <h1 className="text-3xl font-bold">404 Not Found</h1>
                <p className="muted mt-3">This page does not exist. Check the URL for spelling mistakes.</p>
                <p className="mt-6 flex flex-wrap justify-center gap-6 ">
                    <Link href="/" className="link py-2">See all status codes</Link>
                    <Link href="/status/404" className="link py-2">What does 404 mean?</Link>
                </p>
            </main>
            <Footer />
        </>
    );
}
