import type { StatusCodeDetails } from '@/types';

// Every word must match: numbers against the code, other words against its text.
export const matchesQuery = ({ code, title, vendor = '', description, claude }: StatusCodeDetails, query: string) => {
    const text = `${title} ${vendor} ${description} ${claude ? `claude api ${claude}` : ''}`.toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) =>
        /^\d+$/.test(word) ? String(code).includes(word) : /^\dxx$/.test(word) ? String(code)[0] === word[0] : text.includes(word)
    );
};
