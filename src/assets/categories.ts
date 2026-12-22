export const CATEGORIES = [
    { id: 1, name: 'Informational', summary: 'The request was received. Please wait.' },
    { id: 2, name: 'Success', summary: 'The request worked.' },
    { id: 3, name: 'Redirection', summary: 'You need to go to another URL, or use your saved copy.' },
    { id: 4, name: 'Client Error', summary: 'There is a problem with the request.' },
    { id: 5, name: 'Server Error', summary: 'The request was fine, but the server failed.' },
] as const;

export const categoryOf = (code: number) => Math.floor(code / 100);
