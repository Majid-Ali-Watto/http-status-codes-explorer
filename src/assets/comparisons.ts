export const COMPARISONS = [
    { codes: [401, 403], difference: '401 means the server does not know who you are, so log in and try again. 403 means it knows enough to say no, so logging in again will not help.' },
    { codes: [301, 302], difference: '301 is a permanent move, so browsers and search engines remember the new URL. 302 is temporary, so they keep using the old one.' },
    { codes: [307, 308], difference: 'Both keep the same method and body. 307 is a temporary redirect and 308 is permanent.' },
    { codes: [400, 422], difference: '400 means the server could not understand the request, such as broken JSON. 422 means it understood the request, but the values in it are not valid.' },
    { codes: [500, 502], difference: '500 means the server itself failed. 502 means a proxy got a bad answer from the server behind it.' },
    { codes: [503, 504], difference: '503 means the server cannot take requests right now. 504 means a proxy waited too long for the server behind it.' },
];
