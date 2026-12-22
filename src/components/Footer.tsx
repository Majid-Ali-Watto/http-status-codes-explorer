import { AUTHOR, AUTHOR_LABEL, IANA_REGISTRY_URL } from '@/assets/site';

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-slate-200 py-4 text-center text-sm dark:border-slate-800">
            <a href={IANA_REGISTRY_URL} target="_blank" rel="noopener noreferrer" className="link mx-3 inline-block py-2">
                Reference: IANA registry
            </a>
            <a href={AUTHOR.url} target="_blank" rel="noopener noreferrer" className="muted inline-block rounded py-2 hover:underline">
                {AUTHOR_LABEL}
            </a>
        </footer>
    );
}
