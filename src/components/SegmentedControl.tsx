interface Option<T> {
    value: T;
    label: string;
    title?: string;
}

interface SegmentedControlProps<T extends string | number> {
    label: string;
    options: readonly Option<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
}

export default function SegmentedControl<T extends string | number>({ label, options, value, onChange, className = '' }: SegmentedControlProps<T>) {
    return (
        <div className={`flex gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800 ${className}`} role="group" aria-label={label}>
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    title={option.title}
                    aria-pressed={value === option.value}
                    onClick={() => onChange(option.value)}
                    className={`min-h-9 flex-1 whitespace-nowrap rounded-md px-1 text-sm font-medium sm:px-3 ${
                        value === option.value ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-600 dark:text-white' : 'muted hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
