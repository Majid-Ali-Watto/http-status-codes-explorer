import { categoryOf } from '@/assets/categories';
import { StatusCodeDetails } from '@/types';

// Accent per status class (1xx-5xx); full class names so Tailwind can detect them.
const CLASS_ACCENT: Record<number, string> = {
    1: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
    2: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
    3: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    4: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
    5: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
};

export function CodeBadge({ code, label = code, className = '' }: { code: number; label?: React.ReactNode; className?: string }) {
    return (
        <span className={`inline-block shrink-0 rounded-md px-2 py-0.5 font-mono font-semibold ${CLASS_ACCENT[categoryOf(code)]} ${className}`}>
            {label}
        </span>
    );
}

export function VendorBadge({ vendor }: { vendor?: string }) {
    if (!vendor) return null;
    return (
        <span className="muted ml-2 inline-block rounded-full border border-slate-300 px-2 py-0.5 align-middle text-xs font-normal tracking-normal dark:border-slate-700">
            Unofficial: {vendor}
        </span>
    );
}

export default function CodeDetails({ code }: { code: StatusCodeDetails }) {
    const notes = [['Example', code.example], ['What to do', code.whatToDo], ['Claude API', code.claude]];
    return (
        <div className="max-w-prose leading-relaxed">
            <p>{code.description}</p>
            {notes.map(([label, text]) => text && (
                <div key={label} className="mt-3">
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="muted">{text}</p>
                </div>
            ))}
        </div>
    );
}
