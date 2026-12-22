import { useState } from 'react';
import { StatusCodeDetails } from '@/types';
import { formatResponseHeaders } from '@/utils/formatHeaders';

function Block({ label, children }: { label: string; children?: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(children!);
        } catch {
            return; // Clipboard blocked: the text can still be selected by hand.
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <div className="mt-3 min-w-0">
            <div className="mb-1 flex min-h-9 items-center justify-between gap-2">
                <p className="text-sm font-semibold">{label}</p>
                {children && (
                    <button type="button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`} className="muted min-h-9 rounded-lg px-3 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-800">
                        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                )}
            </div>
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
