export interface StatusCodeDetails {
    code: number;
    title: string;
    /** Who uses the code, when it is not part of the HTTP standard. */
    vendor?: string;
    /** Claude API error type or note for this code, when it has one. */
    claude?: string;
    description: string;
    example: string;
    /** Plain-English advice for the person who sees this code. */
    whatToDo: string;
    /** Example request body, when the request has one. */
    payload?: string;
    /** Example response headers (the status line is derived from code and title). */
    headers: Record<string, string>;
    /** Example response body, when there is one. */
    response?: string;
}
