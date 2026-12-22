import { StatusCodeDetails } from '@/types';
import { formatResponseHeaders } from '@/utils/formatHeaders';

function Block({ label, children }: { label: string; children?: string }) {
    return (
        <div className="mt-3 min-w-0">
            <p className="mb-1 text-sm font-semibold">{label}</p>
            {children ? (
                <pre tabIndex={0} aria-label={label} className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100 dark:bg-black">{children}</pre>
            ) : (
                <p className="muted text-sm">None</p>
            )}
        </div>
    );
}

export default function CodeExamples({ code }: { code: StatusCodeDetails }) {
    return (
        <div className="min-w-0">
            <Block label="Request payload">{code.payload}</Block>
            <Block label="Response headers">{formatResponseHeaders(code)}</Block>
            <Block label="Response body">{code.response}</Block>
        </div>
    );
}
