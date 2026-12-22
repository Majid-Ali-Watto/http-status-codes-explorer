import Link from 'next/link';
import { StatusCodeDetails } from '@/types';
import { CATEGORIES, categoryOf } from '@/assets/categories';
import { usePersistedState } from '@/utils/usePersistedState';
import DownloadButton from './DownloadButton';
import Search from './Search';
import SegmentedControl from './SegmentedControl';
import CodeDetails, { CodeBadge, VendorBadge } from './CodeDetails';
import CodeExamples from './CodeExamples';

const VIEWS = ['list', 'cards'] as const;
const LAYOUTS = ['flat', 'sections'] as const;
const SOURCES = [
    { value: 'all', label: 'All', title: 'Official and unofficial' },
    { value: 'official', label: 'Official' },
    { value: 'unofficial', label: 'Unofficial', title: 'Used by one vendor or tool' },
] as const;
type Source = (typeof SOURCES)[number]['value'];

type Category = 'all' | number;
type Heading = 'h2' | 'h3';

const CATEGORY_OPTIONS = [
    { value: 'all' as Category, label: 'All', title: 'All status codes' },
    ...CATEGORIES.map(({ id, name }) => ({ value: id as Category, label: `${id}xx`, title: `${id}xx ${name}` })),
];

interface CodeListProps {
    filteredCode: StatusCodeDetails[];
    query: string;
    onQueryChange: (query: string) => void;
    category: Category;
    onCategoryChange: (category: Category) => void;
    source: Source;
    onSourceChange: (source: Source) => void;
}

export { SOURCES };
export type { Category, Source };

export default function CodeList({ filteredCode, query, onQueryChange, category, onCategoryChange, source, onSourceChange }: CodeListProps) {
    const [view, setView] = usePersistedState('status-codes-view', 'list', VIEWS);
    const [layout, setLayout] = usePersistedState('status-codes-layout', 'flat', LAYOUTS);

    const renderCodes = (codes: StatusCodeDetails[], Heading: Heading) =>
        view === 'cards' ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {codes.map((code) => <StatusCard key={code.code} code={code} Heading={Heading} />)}
            </div>
        ) : (
            <div className="grid grid-cols-1 gap-2">
                {codes.map((code) => <StatusCode key={code.code} code={code} Heading={Heading} />)}
            </div>
        );

    return (
        <div>
            {/* Not sticky on short (landscape phone) screens, where it would cover the list. */}
            <div className="z-40 -mx-4 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 [@media(min-height:600px)]:sticky [@media(min-height:600px)]:top-0">
                <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
                    <div className="flex flex-1 gap-2">
                        <Search query={query} onQueryChange={onQueryChange} />
                        <DownloadButton filteredCode={filteredCode} />
                    </div>
                    <SegmentedControl label="Filter by category" options={CATEGORY_OPTIONS} value={category} onChange={onCategoryChange} />
                </div>
            </div>
            <div className="my-4 flex flex-wrap items-center justify-between gap-3">
                <p className="muted text-sm" role="status">{filteredCode.length} {filteredCode.length === 1 ? 'code' : 'codes'}</p>
                <div className="flex flex-wrap gap-2">
                    <SegmentedControl label="Filter by official status" options={SOURCES} value={source} onChange={onSourceChange} />
                    <SegmentedControl
                        label="Choose layout"
                        options={[{ value: 'flat', label: 'Flat' }, { value: 'sections', label: 'Sections', title: 'Group by category' }]}
                        value={layout}
                        onChange={setLayout}
                    />
                    <SegmentedControl
                        label="Choose view"
                        options={[{ value: 'list', label: 'List' }, { value: 'cards', label: 'Cards' }]}
                        value={view}
                        onChange={setView}
                    />
                </div>
            </div>
            {filteredCode.length === 0 ? (
                <div className="card px-4 py-12 text-center">
                    <p>No status codes found. Try another number or word.</p>
                    <button type="button" className="link mt-2 min-h-11 px-3" onClick={() => { onQueryChange(''); onCategoryChange('all'); onSourceChange('all'); }}>
                        Clear search and filter
                    </button>
                </div>
            ) : layout === 'sections' ? (
                <div className="flex flex-col gap-10">
                    {CATEGORIES.map(({ id, name }) => {
                        const codes = filteredCode.filter((code) => categoryOf(code.code) === id);
                        if (codes.length === 0) return null;
                        return (
                            <section key={id} aria-labelledby={`category-${id}`}>
                                <h2 id={`category-${id}`} className="mb-3 scroll-mt-32 text-lg font-bold sm:text-xl">
                                    {id}xx {name} <span className="muted text-sm font-normal">({codes.length})</span>
                                </h2>
                                {renderCodes(codes, 'h3')}
                            </section>
                        );
                    })}
                </div>
            ) : (
                renderCodes(filteredCode, 'h2')
            )}
        </div>
    );
}

interface StatusCodeProps {
    code: StatusCodeDetails;
    Heading: Heading;
}

function StatusCard({ code, Heading }: StatusCodeProps) {
    return (
        <article className="card flex min-w-0 flex-col p-4 transition-shadow hover:shadow-md sm:p-5">
            <Heading className="mb-3 text-lg font-semibold">
                <CodeBadge code={code.code} className="mr-2" />
                {code.title}
                <VendorBadge vendor={code.vendor} />
            </Heading>
            <CodeDetails code={code} />
            <div className="mt-auto pt-3">
                <details>
                    <summary className="cursor-pointer py-2 text-sm font-semibold">Payload, headers &amp; response</summary>
                    <CodeExamples code={code} />
                </details>
                <Link href={`/status/${code.code}`} prefetch={false} className="link inline-block py-2 text-sm">
                    Open the {code.code} page
                </Link>
            </div>
        </article>
    );
}

function StatusCode({ code, Heading }: StatusCodeProps) {
    return (
        <details className="card group overflow-hidden">
            <summary className="flex min-h-14 scroll-mt-32 cursor-pointer list-none items-center gap-3 px-3 py-2 hover:bg-slate-100 focus-visible:-outline-offset-2 dark:hover:bg-slate-800 sm:px-4 [&::-webkit-details-marker]:hidden">
                <CodeBadge code={code.code} />
                <Heading className="min-w-0 flex-1 font-semibold sm:text-lg">
                    {code.title}
                    <VendorBadge vendor={code.vendor} />
                </Heading>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" className="muted shrink-0 transition-transform group-open:rotate-90">
                    <path d="m9 6 6 6-6 6" />
                </svg>
            </summary>
            <div className="border-t border-slate-200 p-4 dark:border-slate-800">
                <div className="grid gap-x-8 gap-y-4 lg:grid-cols-2">
                    <CodeDetails code={code} />
                    <CodeExamples code={code} />
                </div>
                <Link href={`/status/${code.code}`} prefetch={false} className="link mt-2 inline-block py-2 text-sm">
                    Open the {code.code} page
                </Link>
            </div>
        </details>
    );
}
