interface SearchProps {
    query: string;
    onQueryChange: (query: string) => void;
}

export default function Search({ query, onQueryChange }: SearchProps) {
    return (
        // text-base: iOS zooms the page when focusing an input under 16px.
        <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Search HTTP status codes by number or word"
            placeholder="Search: 404, timeout"
            className="h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-base placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900"
        />
    );
}
