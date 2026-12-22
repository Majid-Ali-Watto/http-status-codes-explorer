import Link from "next/link";
import { SITE_NAME } from "@/assets/site";
import InstallButton from "./InstallButton";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
    return (
        <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-white">
                Skip to content
            </a>
            <div className="container-page flex items-center justify-between gap-3 py-2">
                <Link href="/" className="flex min-h-11 items-center gap-2 rounded-lg font-semibold sm:text-lg">
                    <span aria-hidden="true" className="hidden rounded-md bg-slate-900 px-2 py-1 font-mono text-xs text-white dark:bg-slate-100 dark:text-slate-900 sm:inline">200</span>
                    <span className="sm:hidden">HTTP Codes</span>
                    <span className="hidden sm:inline">{SITE_NAME}</span>
                </Link>
                <div className="flex shrink-0 items-center gap-1">
                    <Link href="/debug" className="flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold sm:px-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                        Debug
                    </Link>
                    <InstallButton />
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
