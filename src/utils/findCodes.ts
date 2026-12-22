import type { StatusCodeDetails } from '@/types';

// Where a status code usually appears in logs and errors, e.g. "HTTP/1.1 429", "status: 404", "error 502".
const LABELLED = /(?:HTTP(?:\/[\d.]+)?|status(?:[ _]?code)?|statusCode|error|response|code)["']?\s*[:=]?\s*["']?(\d{3})\b/gi;

// Most certain clue first: labelled numbers, Claude error types, titles, then any three-digit number.
export function findCodes(text: string, codes: StatusCodeDetails[]): StatusCodeDetails[] {
    const lower = text.toLowerCase();
    const byNumbers = (numbers: number[]) => numbers.flatMap((number) => codes.filter(({ code }) => code === number));
    const steps = [
        () => byNumbers([...text.matchAll(LABELLED)].map((match) => Number(match[1]))),
        () => codes.filter(({ claude }) => {
            const type = claude?.match(/^([a-z_]+_(?:error|too_large)):/)?.[1];
            return type && lower.includes(type);
        }),
        // Whole words, and not very short titles such as "OK".
        () => codes.filter(({ title }) => title.length > 4 && new RegExp(`\\b${title.replace(/[^\w ]/g, '\\$&')}\\b`, 'i').test(text)),
        () => byNumbers([...text.matchAll(/(?<![\d.:-])\d{3}(?![\d.:-]|\s?ms\b)/g)].map((match) => Number(match[0]))),
    ];
    for (const step of steps) {
        const found = step();
        if (found.length) return [...new Set(found)];
    }
    return [];
}
