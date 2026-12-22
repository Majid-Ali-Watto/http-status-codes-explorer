// No React state: the <html> class is the source of truth, so the static HTML never mismatches.
export default function ThemeToggle() {
    const toggle = () => {
        const dark = document.documentElement.classList.toggle('dark');
        try {
            localStorage.setItem('theme', dark ? 'dark' : 'light');
        } catch {
            // Storage blocked: the choice still applies until reload.
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Switch between light and dark theme"
            title="Switch between light and dark theme"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-lg hover:bg-slate-100 dark:hover:bg-slate-800"
        >
            <span aria-hidden="true" className="dark:hidden">🌙</span>
            <span aria-hidden="true" className="hidden dark:inline">☀️</span>
        </button>
    );
}
