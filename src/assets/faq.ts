export const FAQ = [
    {
        question: 'What is an HTTP status code?',
        answer: 'It is a three-digit number that a server sends back with every response. It tells the browser or app if the request worked, and if not, what kind of problem there was.',
    },
    {
        question: 'What is the difference between 401 and 403?',
        answer: '401 means the server does not know who you are, so you need to log in. 403 means the server will not let you in, even if you are logged in.',
    },
    {
        question: 'What is the difference between 301 and 302?',
        answer: '301 means the page has moved for good, so search engines should use the new URL. 302 means the move is only for now, so they should keep the old URL.',
    },
    {
        question: 'What is the difference between 500, 502, 503 and 504?',
        answer: '500 means the server itself had an error. 502 means a proxy got a bad answer from the server behind it. 503 means the server is too busy or down for maintenance. 504 means the server behind the proxy took too long to answer.',
    },
    {
        question: 'What are unofficial status codes?',
        answer: 'They are codes that companies and tools such as Cloudflare, nginx and AWS use for their own needs. They are not part of the HTTP standard, so the same number can mean different things in different places.',
    },
];
