import { useMemo, useState } from 'react';
import Link from 'next/link';
import CodeDetails, { CodeBadge, VendorBadge } from '@/components/CodeDetails';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Seo from '@/components/Seo';
import statusCodes from '@/assets/codes-list';
import { SITE_URL } from '@/assets/site';
import { findCodes } from '@/utils/findCodes';

const TITLE = 'HTTP Error Debugging Helper';
const DESCRIPTION = 'Paste an HTTP response, log line or error message to find the status code and how to fix it.';

export default function DebugPage() {
    const [text, setText] = useState('');
    const found = useMemo(() => findCodes(text, statusCodes), [text]);
    return (
        <>
            <Seo
                title={TITLE}
                description={DESCRIPTION}
                path="debug"
                structuredData={{ '@context': 'https://schema.org', '@type': 'WebApplication', name: TITLE, description: DESCRIPTION, url: `${SITE_URL}debug` }}
            />
            <Header />
            <main id="main" className="container-page py-6 sm:py-10">
                <div className="mx-auto max-w-4xl">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{TITLE}</h1>
                    <p className="muted mt-3">{DESCRIPTION} Your text stays in your browser.</p>
                    <textarea
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        rows={8}
                        spellCheck={false}
                        aria-label="Response or error message"
                        placeholder={'HTTP/1.1 429 Too Many Requests\nRetry-After: 60'}
                        className="mt-4 w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-base placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900"
                    />
                    <p className="muted my-3 text-sm" role="status">
                        {!text.trim() ? '' : found.length ? `Found ${found.map(({ code }) => code).join(', ')}` : 'No status code found. Try pasting the status line or the full error.'}
                    </p>
                    <div className="grid gap-4">
                        {found.map((code) => (
                            <section key={code.code} className="card p-4 sm:p-6">
                                <h2 className="mb-3 text-lg font-semibold">
                                    <CodeBadge code={code.code} className="mr-2" />
                                    {code.title}
                                    <VendorBadge vendor={code.vendor} />
                                </h2>
                                <CodeDetails code={code} />
                                <Link href={`/status/${code.code}`} prefetch={false} className="link mt-2 inline-block py-2 text-sm">Open the {code.code} page</Link>
                            </section>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
