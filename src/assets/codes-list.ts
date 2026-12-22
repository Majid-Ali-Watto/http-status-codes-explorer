
import type { StatusCodeDetails } from "@/types";
const statusCodes: StatusCodeDetails[] = [
    // Informational responses (100-199)
    {
        code: 100,
        title: "Continue",
        description: "The server has received the request headers and nothing is wrong so far. The client can now send the request body. This saves time with large uploads, because the server can say no before the body is sent.",
        example: "A client wants to upload a big file. It first sends the headers with 'Expect: 100-continue' and waits. The server answers 100, so the client sends the file.",
        whatToDo: "Nothing to fix. Your HTTP client normally handles this for you and then waits for the final response.",
        payload: `{
  "name": "quarterly-report",
  "rows": 250000
}`,
        headers: {}
    },
    {
        code: 101,
        title: "Switching Protocols",
        description: "The client asked to switch to another protocol, and the server agreed. From now on, both sides use the new protocol on the same connection.",
        example: "A chat app opens a WebSocket. The browser sends 'Upgrade: websocket' and the server answers 101.",
        whatToDo: "Nothing to fix. If a WebSocket does not connect, check that your proxy passes on the Upgrade and Connection headers.",
        headers: {
            "Upgrade": "websocket",
            "Connection": "Upgrade",
            "Sec-WebSocket-Accept": "s3pPLMBiTxaQ9kYGzzhZRbK+xOo="
        }
    },
    {
        code: 102,
        title: "Processing",
        description: "The server has received the request and is still working on it. It sends this so the client does not give up waiting. It comes from WebDAV (an HTTP extension for managing files) and is rarely used today.",
        example: "A WebDAV client asks for the details of a very large folder. The server sends 102 while it prepares the answer.",
        whatToDo: "Keep waiting for the final response. For long jobs in a new API, return 202 Accepted instead.",
        payload: `<?xml version="1.0" encoding="utf-8"?>
<D:propfind xmlns:D="DAV:">
  <D:allprop/>
</D:propfind>`,
        headers: {}
    },
    {
        code: 103,
        title: "Early Hints",
        description: "The server sends some headers early, before the full response is ready. The browser can start loading files such as CSS and fonts while it waits, so the page opens faster.",
        example: "A page takes one second to build. The server first sends 103 with links to the CSS and JavaScript files, then sends the page with 200 OK.",
        whatToDo: "Nothing to fix. Use it to speed up slow pages by listing the most important files in Link headers.",
        headers: {
            "Link": "</style.css>; rel=preload; as=style, </app.js>; rel=preload; as=script"
        }
    },
    {
        code: 104,
        title: "Upload Resumption Supported",
        description: "The server supports uploads that can be continued after a break. It tells the client which URL to use if the connection is lost. This code is new and only has a temporary registration, so it may still change.",
        example: "A client starts uploading a large video. The server sends 104 with an upload URL. If the connection drops, the client continues from where it stopped.",
        whatToDo: "Save the URL from the Location header and use it to continue the upload if the connection breaks.",
        payload: `(large file bytes)`,
        headers: {
            "Location": "/uploads/abc123"
        }
    },

    // Successful responses (200-299)
    {
        code: 200,
        title: "OK",
        claude: "A 200 does not always mean you got a full answer. Check stop_reason: 'max_tokens' means the answer was cut off, and 'refusal' means Claude declined.",
        description: "The request worked. What you get back depends on the method: GET returns the data you asked for, and POST returns the result of the action.",
        example: "GET /users returns the list of users.",
        whatToDo: "Nothing to fix. When you build an API, do not return 200 for errors. Use a 4xx or 5xx code so clients can see that something failed.",
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache"
        },
        response: `[
  {
    "id": 1,
    "name": "Ada Lovelace"
  },
  {
    "id": 2,
    "name": "Alan Turing"
  }
]`
    },
    {
        code: 201,
        title: "Created",
        description: "The request worked and the server created something new. The Location header usually gives the URL of the new item.",
        example: "POST /users creates a new user. The response includes the new user and its URL, /users/124.",
        whatToDo: "Read the new item's ID or URL from the response. In your own API, use 201 instead of 200 when something is created.",
        payload: `{
  "name": "Ada Lovelace",
  "email": "ada@example.com"
}`,
        headers: {
            "Content-Type": "application/json",
            "Location": "/users/124"
        },
        response: `{
  "id": 124,
  "name": "Ada Lovelace",
  "email": "ada@example.com"
}`
    },
    {
        code: 202,
        title: "Accepted",
        description: "The server has accepted the request but has not finished the work yet. The work will run later, and it may still fail.",
        example: "POST /reports asks for a monthly report. The server puts the job in a queue and answers 202 with a job ID.",
        whatToDo: "Do not treat this as finished. Check the job URL from time to time, or wait for a notification.",
        payload: `{
  "report": "monthly-sales"
}`,
        headers: {
            "Content-Type": "application/json",
            "Location": "/jobs/789"
        },
        response: `{
  "jobId": "789",
  "status": "queued"
}`
    },
    {
        code: 203,
        title: "Non-Authoritative Information",
        description: "The request worked, but a proxy between you and the server changed the response. The content may be different from what the original server sent.",
        example: "A company proxy changes the data in an API response before passing it on, so it returns 203 instead of 200.",
        whatToDo: "If you need the exact original data, send the request to the server without the proxy.",
        headers: {
            "Content-Type": "application/json",
            "Via": "1.1 proxy.example.com"
        },
        response: `{
  "price": 19.99,
  "currency": "USD"
}`
    },
    {
        code: 204,
        title: "No Content",
        description: "The request worked and there is nothing to send back. The response has no body.",
        example: "DELETE /users/123 deletes the user and returns 204 with an empty response.",
        whatToDo: "Do not try to read or parse the body, because it is empty. Calling response.json() on a 204 causes an error.",
        headers: {}
    },
    {
        code: 205,
        title: "Reset Content",
        description: "The request worked, and the client should reset the page or form that sent it. The response has no body.",
        example: "A user submits a data entry form. The server answers 205 so the form is cleared and ready for the next entry.",
        whatToDo: "Clear the form in your own code. Browsers do not reset it for you.",
        payload: `name=Ada&message=Hello`,
        headers: {
            "Content-Length": "0"
        }
    },
    {
        code: 206,
        title: "Partial Content",
        description: "The server is sending only one part of a file, because the client asked for that part with a Range header. This is used to continue downloads and to jump to a point in a video.",
        example: "A video player asks for the first 1024 bytes with 'Range: bytes=0-1023'. The server sends only those bytes.",
        whatToDo: "Use the Content-Range header to see which part you have, then ask for the next part.",
        headers: {
            "Content-Type": "video/mp4",
            "Content-Range": "bytes 0-1023/146515",
            "Content-Length": "1024",
            "Accept-Ranges": "bytes"
        },
        response: `(first 1024 bytes of the file)`
    },
    {
        code: 207,
        title: "Multi-Status",
        description: "The response contains several results, one for each item. Some items may have worked and others may have failed. It comes from WebDAV (an HTTP extension for managing files).",
        example: "A client asks about two files in one request. One returns 200 OK and the other returns 403 Forbidden, all inside one 207 response.",
        whatToDo: "Do not assume that everything worked. Read the status of each item in the response body.",
        payload: `<?xml version="1.0" encoding="utf-8"?>
<D:propfind xmlns:D="DAV:">
  <D:allprop/>
</D:propfind>`,
        headers: {
            "Content-Type": "application/xml; charset=\"utf-8\""
        },
        response: `<?xml version="1.0" encoding="utf-8"?>
<D:multistatus xmlns:D="DAV:">
  <D:response>
    <D:href>/docs/a.txt</D:href>
    <D:status>HTTP/1.1 200 OK</D:status>
  </D:response>
  <D:response>
    <D:href>/docs/b.txt</D:href>
    <D:status>HTTP/1.1 403 Forbidden</D:status>
  </D:response>
</D:multistatus>`
    },
    {
        code: 208,
        title: "Already Reported",
        description: "This is used inside a 207 Multi-Status response. It means this folder was already listed earlier in the same response, so its contents are not repeated.",
        example: "The same folder can be reached by two paths. The server lists it fully the first time and marks it 208 the second time.",
        whatToDo: "Nothing to fix. Use the details given earlier in the same response.",
        payload: `<?xml version="1.0" encoding="utf-8"?>
<D:propfind xmlns:D="DAV:">
  <D:allprop/>
</D:propfind>`,
        headers: {
            "Content-Type": "application/xml; charset=\"utf-8\""
        },
        response: `<?xml version="1.0" encoding="utf-8"?>
<D:multistatus xmlns:D="DAV:">
  <D:response>
    <D:href>/docs/shared/</D:href>
    <D:propstat>
      <D:prop/>
      <D:status>HTTP/1.1 208 Already Reported</D:status>
    </D:propstat>
  </D:response>
</D:multistatus>`
    },
    {
        code: 218,
        title: "This is fine",
        vendor: "Apache",
        description: "This is an informal code linked to the Apache web server. It lets a backend's own error page reach the user, instead of being replaced by Apache's error page.",
        example: "A backend behind Apache returns 218 with its own error page. Apache passes the page on without changing it.",
        whatToDo: "Do not use it in new projects. Return the correct 4xx or 5xx code and change the proxy settings instead.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><body>Custom error page from the backend</body></html>`
    },
    {
        code: 226,
        title: "IM Used",
        description: "The server sends only what has changed since the version the client already has, not the whole file. IM stands for 'instance manipulation'. This code is very rare.",
        example: "A client has version 1 of a page and asks for the changes. The server sends only the difference between version 1 and version 2.",
        whatToDo: "Apply the changes to your saved copy. If your client does not support this, do not send the A-IM header.",
        headers: {
            "IM": "vcdiff",
            "ETag": "\"v2\"",
            "Content-Type": "text/html"
        },
        response: `(delta-encoded changes since version v1)`
    },

    // Redirection messages (300-399)
    {
        code: 300,
        title: "Multiple Choices",
        description: "There is more than one version of what you asked for, and you can choose one. The server may suggest its favourite in the Location header.",
        example: "GET /downloads/app can return a .zip or a .tar.gz file. The server sends a list with both links.",
        whatToDo: "Pick one of the links in the response and request it directly.",
        headers: {
            "Content-Type": "application/json",
            "Location": "/downloads/app.zip"
        },
        response: `{
  "choices": [
    {
      "url": "/downloads/app.zip",
      "type": "application/zip"
    },
    {
      "url": "/downloads/app.tar.gz",
      "type": "application/gzip"
    }
  ]
}`
    },
    {
        code: 301,
        title: "Moved Permanently",
        description: "The page has moved to a new URL for good. Browsers and search engines should use the new URL from now on. Some clients change a POST request to GET when they follow it.",
        example: "A website moves /old-page to /new-page. Visitors to the old URL are sent to the new one.",
        whatToDo: "Update your links to the new URL. For SEO, use 301 or 308 when a page moves for good, so search engines move its ranking to the new URL.",
        headers: {
            "Location": "https://example.com/new-page",
            "Cache-Control": "max-age=31536000"
        }
    },
    {
        code: 302,
        title: "Found",
        description: "The page is at a different URL for now. Keep using the original URL in the future, because the move is temporary. Some clients change a POST request to GET when they follow it.",
        example: "A visitor opens /dashboard without logging in. The server sends them to /login.",
        whatToDo: "Nothing to fix for a short move. If the move is for good, use 301. If the method must stay the same, use 307.",
        headers: {
            "Location": "/login?next=/dashboard"
        }
    },
    {
        code: 303,
        title: "See Other",
        description: "The answer is at another URL, and you should get it with a GET request. It is often used after a form is sent, so that refreshing the page does not send the form again.",
        example: "A user sends a contact form with POST /submit. The server redirects the browser to GET /status/42.",
        whatToDo: "Follow the Location header with a GET request. In your own app, use it to redirect after a form is submitted.",
        payload: `{
  "form": "contact",
  "message": "Hello"
}`,
        headers: {
            "Location": "/status/42"
        }
    },
    {
        code: 304,
        title: "Not Modified",
        description: "The page has not changed since your last visit, so the server does not send it again. The browser uses the copy it already saved. This saves time and data.",
        example: "A browser asks for a logo it saved earlier and sends the saved ETag. The logo is the same, so the server answers 304 with no body.",
        whatToDo: "Nothing to fix. If you still see an old version, clear your cache or change the file name when the file changes.",
        headers: {
            "ETag": "\"33a64df5\"",
            "Cache-Control": "max-age=3600"
        }
    },
    {
        code: 305,
        title: "Use Proxy",
        description: "The server wanted the client to use a proxy to reach this page. This code is no longer used because it was a security risk, and modern browsers ignore it.",
        example: "An old server answers 305 with a proxy address in the Location header.",
        whatToDo: "Do not use it. Set up the proxy in the browser, the system or the network instead.",
        headers: {
            "Location": "http://proxy.example.com:8080"
        }
    },
    {
        code: 306,
        title: "Switch Proxy",
        description: "This code is no longer used. In an old draft it meant that the next requests should use a different proxy. The number is now reserved.",
        example: "You should not see this code in real life. No modern server sends it.",
        whatToDo: "Do not use it. If a server sends it, the server is probably set up incorrectly.",
        headers: {}
    },
    {
        code: 307,
        title: "Temporary Redirect",
        description: "The page is at a different URL for now. The client must repeat the same request there, with the same method and body. A POST stays a POST.",
        example: "POST /submit is moved to /v2/submit during maintenance. The client sends the same POST and the same data to the new URL.",
        whatToDo: "Keep using the original URL for future requests. Choose 307 instead of 302 when the method must not change.",
        payload: `{
  "name": "Ada"
}`,
        headers: {
            "Location": "/v2/submit"
        }
    },
    {
        code: 308,
        title: "Permanent Redirect",
        description: "The page has moved to a new URL for good, and the client must keep the same method and body. It is like 301, but a POST always stays a POST.",
        example: "An API moves from /v1/users to /v2/users. A client that sends POST to the old URL repeats the same POST at the new one.",
        whatToDo: "Update your code and links to the new URL. Choose 308 instead of 301 when an API endpoint moves.",
        payload: `{
  "name": "Ada"
}`,
        headers: {
            "Location": "https://api.example.com/v2/users"
        }
    },

    // Client error responses (400-499)
    {
        code: 400,
        title: "Bad Request",
        claude: "invalid_request_error: something in the request is wrong, such as a missing max_tokens, an unsupported setting or a prompt that is too long. Fix it before you send it again.",
        description: "The server cannot understand the request because something in it is wrong. Common reasons are broken JSON, a missing value or a badly formed URL.",
        example: "A client sends JSON with an extra comma. The server cannot read it and returns 400.",
        whatToDo: "Check the JSON, the URL and the headers. Do not send the same request again until you have fixed it. In a browser, clearing the site's cookies sometimes helps.",
        payload: `{"name": "Ada",}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Bad Request",
  "message": "Malformed JSON: unexpected token } at position 15"
}`
    },
    {
        code: 401,
        title: "Unauthorized",
        claude: "authentication_error: the API key or token is missing, wrong or revoked.",
        description: "You need to log in first. Your login details or token are missing, wrong or expired. The name says 'Unauthorized', but it really means 'not logged in'.",
        example: "GET /profile is sent without a token, so the server returns 401.",
        whatToDo: "Log in again, or send a valid token in the Authorization header. If you are logged in but not allowed, the code should be 403.",
        headers: {
            "Content-Type": "application/json",
            "WWW-Authenticate": "Bearer realm=\"api\""
        },
        response: `{
  "error": "Unauthorized",
  "message": "Missing or invalid access token"
}`
    },
    {
        code: 402,
        title: "Payment Required",
        claude: "billing_error: there is a problem with billing or payment. Check the billing settings in the Claude Console.",
        description: "Payment is needed before you can continue. The HTTP standard keeps this code for future use, but some services already use it for unpaid plans or failed payments.",
        example: "A user on the free plan tries to use a paid feature, and the API returns 402.",
        whatToDo: "Check your plan, your balance and your payment method. Read the response body, because each service uses this code differently.",
        payload: `{
  "plan": "pro"
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Payment Required",
  "message": "Upgrade to a paid plan to use this feature"
}`
    },
    {
        code: 403,
        title: "Forbidden",
        claude: "permission_error: your key or organization is not allowed to do this. Check your access and workspace settings.",
        description: "The server understood the request but will not allow it. You do not have permission. Logging in again with the same account will not help.",
        example: "A normal user opens the /admin page and gets 403.",
        whatToDo: "Ask the owner for access or use an account with permission. If it is your site, check the file permissions, user roles and firewall rules.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Forbidden",
  "message": "You do not have permission to access this resource"
}`
    },
    {
        code: 404,
        title: "Not Found",
        claude: "not_found_error: the URL is wrong, or the model ID does not exist or is not open to your organization.",
        description: "The server cannot find the page or item you asked for. The URL may be wrong, or the page may have been moved or deleted.",
        example: "GET /nonexistent returns 404 because there is no such page.",
        whatToDo: "Check the URL for spelling mistakes. If you own the site, fix the broken links and redirect moved pages with 301.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Not Found",
  "message": "No resource exists at /nonexistent"
}`
    },
    {
        code: 405,
        title: "Method Not Allowed",
        description: "The URL exists, but it does not support the method you used, such as POST or DELETE. The Allow header lists the methods that work.",
        example: "POST /users/123 returns 405 because this URL only accepts GET, HEAD and OPTIONS.",
        whatToDo: "Look at the Allow header and use one of those methods. Also check that the URL is the right one.",
        payload: `{
  "name": "Ada"
}`,
        headers: {
            "Content-Type": "application/json",
            "Allow": "GET, HEAD, OPTIONS"
        },
        response: `{
  "error": "Method Not Allowed",
  "message": "POST is not supported on /users/123"
}`
    },
    {
        code: 406,
        title: "Not Acceptable",
        description: "The server cannot send the data in a format you accept. Your Accept header asks for something it does not have.",
        example: "A client asks for XML with 'Accept: application/xml', but the server only has JSON and CSV.",
        whatToDo: "Change the Accept header to a format the server supports, or use '*/*' to accept any format.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Not Acceptable",
  "message": "Supported formats: application/json, text/csv"
}`
    },
    {
        code: 407,
        title: "Proxy Authentication Required",
        description: "You need to log in to the proxy before the request can go through. It is like 401, but it comes from the proxy and not from the website.",
        example: "An office network sends all traffic through a proxy. A request without the proxy username and password gets 407.",
        whatToDo: "Add the correct username and password to your proxy settings, or ask your network admin.",
        headers: {
            "Proxy-Authenticate": "Basic realm=\"Corporate Proxy\""
        }
    },
    {
        code: 408,
        title: "Request Timeout",
        description: "The server waited for the full request, but it did not arrive in time. The server then closed the connection.",
        example: "A phone with a weak signal starts to send a form, but the data arrives too slowly. The server returns 408.",
        whatToDo: "Check your connection and send the request again. If it happens often on your server, increase the request timeout.",
        headers: {
            "Connection": "close"
        }
    },

    {
        code: 409,
        title: "Conflict",
        claude: "conflict_error: the request does not fit the current state of the resource.",
        description: "The request does not fit with the current state of the data. For example, the item already exists or someone else has just changed it.",
        example: "POST /users with the username 'ada' returns 409 because that username is already taken.",
        whatToDo: "Get the latest data, solve the conflict (for example, choose another name) and send the request again.",
        payload: `{
  "username": "ada",
  "email": "ada@example.com"
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Conflict",
  "message": "Username 'ada' already exists"
}`
    },
    {
        code: 410,
        title: "Gone",
        description: "The page was here before, but it has been removed for good. It is like 404, but it tells you clearly that the page is not coming back.",
        example: "GET /summer-sale-2020 returns 410 because the offer ended and the page was deleted.",
        whatToDo: "Remove your links to this page. If you own the site, use 410 to tell search engines that a page was removed on purpose.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Gone",
  "message": "This page was permanently removed"
}`
    },
    {
        code: 411,
        title: "Length Required",
        description: "The server wants to know the size of the body before it accepts the request. The Content-Length header is missing.",
        example: "POST /upload is sent without a Content-Length header, so the server refuses it.",
        whatToDo: "Add a Content-Length header with the size of the body in bytes. Most HTTP clients can do this for you.",
        payload: `(file bytes sent without a Content-Length header)`,
        headers: {
            "Content-Type": "application/json",
            "Connection": "close"
        },
        response: `{
  "error": "Length Required",
  "message": "A Content-Length header is required"
}`
    },
    {
        code: 412,
        title: "Precondition Failed",
        description: "The request had a condition, and that condition is not true. This often protects you from overwriting changes made by someone else.",
        example: "A client sends PUT /documents/7 with 'If-Match: \"v6\"'. The document is already at version 7, so the server returns 412.",
        whatToDo: "Get the latest version and its new ETag, make your change again and send it with the new ETag.",
        payload: `{
  "title": "Draft v2"
}`,
        headers: {
            "Content-Type": "application/json",
            "ETag": "\"v7\""
        },
        response: `{
  "error": "Precondition Failed",
  "message": "The ETag does not match the If-Match header"
}`
    },
    {
        code: 413,
        title: "Content Too Large",
        claude: "request_too_large: the request is too big. Send less text or smaller images, or split the work.",
        description: "The data you sent is bigger than the server allows. This code was called 'Payload Too Large' before.",
        example: "POST /upload with a 50 MB file returns 413 because the limit is 10 MB.",
        whatToDo: "Send a smaller file, compress it or split it into parts. If you own the server, raise the limit (client_max_body_size in nginx).",
        payload: `(file larger than 10 MB)`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Content Too Large",
  "message": "Maximum upload size is 10 MB"
}`
    },
    {
        code: 414,
        title: "URI Too Long",
        description: "The URL is too long for the server. This often happens when too much data is put in the URL.",
        example: "GET /search has thousands of IDs in the query string, and the server returns 414.",
        whatToDo: "Make the URL shorter, or send the data in the body with POST. Also check for a redirect loop that makes the URL longer each time.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "URI Too Long",
  "message": "The query string exceeds 8192 characters"
}`
    },
    {
        code: 415,
        title: "Unsupported Media Type",
        description: "The server does not support the format of the data you sent. The Content-Type header may be wrong or missing.",
        example: "POST /upload with an .exe file returns 415 because only PNG and JPEG images are accepted.",
        whatToDo: "Send a supported format and set the right Content-Type. For a JSON API, use 'Content-Type: application/json'.",
        payload: `(an .exe file)`,
        headers: {
            "Content-Type": "application/json",
            "Accept-Post": "image/png, image/jpeg"
        },
        response: `{
  "error": "Unsupported Media Type",
  "message": "Supported types: image/png, image/jpeg"
}`
    },
    {
        code: 416,
        title: "Range Not Satisfiable",
        description: "You asked for a part of a file that does not exist. For example, the start point is after the end of the file.",
        example: "A client asks for bytes from 200000, but the file is only 146515 bytes long.",
        whatToDo: "Read the real file size from the Content-Range header and ask for a valid part. For a broken download, delete the partial file and start again.",
        headers: {
            "Content-Type": "application/json",
            "Content-Range": "bytes */146515"
        },
        response: `{
  "error": "Range Not Satisfiable",
  "message": "The file is 146515 bytes long"
}`
    },
    {
        code: 417,
        title: "Expectation Failed",
        description: "The request had an Expect header, and the server cannot do what it asks.",
        example: "A client sends an Expect header with a value the server does not know, so the server returns 417.",
        whatToDo: "Remove the Expect header and send the request again.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Expectation Failed",
  "message": "Unsupported Expect value: 200-ok"
}`
    },
    {
        code: 418,
        title: "I'm a teapot",
        description: "This code is a joke from 1 April 1998. A teapot is asked to make coffee, and it refuses. It is not a real error, but some sites use it for fun or to answer bots.",
        example: "A client asks a teapot to brew coffee. The teapot returns 418.",
        whatToDo: "Nothing to fix. Enjoy the joke, but do not use it for real errors in your API.",
        headers: {
            "Content-Type": "text/plain"
        },
        response: `I'm a teapot. I cannot brew coffee.`
    },
    {
        code: 419,
        title: "Page Expired",
        vendor: "Laravel",
        description: "The page was open for too long, and its security token (CSRF token) is missing or expired. Laravel uses this token to check that a form really came from your site.",
        example: "A user leaves a form open for hours and then sends it. The session has ended, so Laravel returns 419.",
        whatToDo: "Refresh the page and send the form again. If you are the developer, add @csrf to the form and check your session settings.",
        payload: `name=Ada&_token=expired-token`,
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><head><title>419 Page Expired</title></head><body><h1>419 Page Expired</h1></body></html>`
    },
    {
        code: 420,
        title: "Enhance Your Calm",
        vendor: "Twitter",
        description: "You are sending too many requests, so slow down. The old Twitter API used this code. The standard code for this is 429. The Spring Framework also had a 420 code, called 'Method Failure'.",
        example: "An app calls the old Twitter search API too often and gets 420.",
        whatToDo: "Wait before you try again and send fewer requests. In your own API, use 429 instead.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Enhance Your Calm",
  "message": "You are being rate limited"
}`
    },
    {
        code: 421,
        title: "Misdirected Request",
        description: "The request reached a server that cannot answer for this website. This can happen when a browser reuses one connection for several domains.",
        example: "A browser reuses its connection to example.com to ask for api.example.org. That server does not handle this domain, so it returns 421.",
        whatToDo: "Try again with a new connection. If you own the server, check the domain names in your TLS certificate and server settings.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Misdirected Request",
  "message": "This server cannot respond for host api.example.org"
}`
    },
    {
        code: 422,
        title: "Unprocessable Content",
        description: "The server can read the request, but the values in it are not valid. The format is correct, but the content is not. This code was called 'Unprocessable Entity' before.",
        example: "POST /users with an empty name and a wrong email address returns 422.",
        whatToDo: "Read the error messages in the response, correct those fields and send the request again.",
        payload: `{
  "name": "",
  "email": "not-an-email"
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Unprocessable Content",
  "errors": [
    {
      "field": "name",
      "message": "Name is required"
    },
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}`
    },
    {
        code: 423,
        title: "Locked",
        description: "The file or item is locked, so you cannot change it now. Someone else may be editing it.",
        example: "PUT /documents/7 returns 423 because another user has locked the document.",
        whatToDo: "Wait until the lock is removed, or ask the other user to close the file.",
        payload: `{
  "title": "Draft v2"
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Locked",
  "message": "The document is locked by another user"
}`
    },
    {
        code: 424,
        title: "Failed Dependency",
        description: "This action failed because another action that it needed failed first. It comes from WebDAV (an HTTP extension for managing files).",
        example: "POST /orders needs a payment first. The payment fails, so the order is not created and the server returns 424.",
        whatToDo: "Find the first action that failed and fix that one. Then send the request again.",
        payload: `{
  "items": [
    {
      "sku": "A-100",
      "qty": 2
    }
  ]
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Failed Dependency",
  "message": "Order not created because payment authorization failed"
}`
    },
    {
        code: 425,
        title: "Too Early",
        description: "The request arrived very early, before the secure connection was fully ready. An attacker could copy and resend such a request, so the server refuses it to be safe.",
        example: "A browser reconnects and sends POST /transfers in the first message (TLS early data). The server returns 425.",
        whatToDo: "Send the request again after the secure connection is ready. Browsers normally do this for you.",
        payload: `{
  "transfer": 100
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Too Early",
  "message": "Retry after the TLS handshake completes"
}`
    },
    {
        code: 426,
        title: "Upgrade Required",
        description: "The server will not answer over the current protocol. You must switch to the protocol named in the Upgrade header.",
        example: "A client opens a WebSocket URL with a normal HTTP request. The server returns 426 and asks for a WebSocket connection.",
        whatToDo: "Read the Upgrade header and connect again with that protocol. You may need to update your client.",
        headers: {
            "Content-Type": "application/json",
            "Upgrade": "websocket",
            "Connection": "Upgrade"
        },
        response: `{
  "error": "Upgrade Required",
  "message": "This URL only accepts WebSocket connections"
}`
    },
    {
        code: 428,
        title: "Precondition Required",
        description: "The server wants your request to include a condition, such as an If-Match header. This stops people from overwriting each other's changes by mistake.",
        example: "PUT /documents/7 is sent without an If-Match header, so the server returns 428.",
        whatToDo: "Get the item first, copy its ETag and send your change with that value in the If-Match header.",
        payload: `{
  "title": "Draft v2"
}`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Precondition Required",
  "message": "This request must include an If-Match header"
}`
    },
    {
        code: 429,
        title: "Too Many Requests",
        claude: "rate_limit_error: you sent too many requests or tokens, or reached a monthly spend limit. For a rate limit, wait for the time in the retry-after header.",
        description: "You sent too many requests in a short time. This is called rate limiting. The Retry-After header may tell you how long to wait.",
        example: "An app sends 101 requests in one minute, but the limit is 100. The last request gets 429.",
        whatToDo: "Wait for the time given in Retry-After, then try again. Send fewer requests, save results in a cache and wait longer after each failure.",
        headers: {
            "Content-Type": "application/json",
            "Retry-After": "60",
            "X-RateLimit-Limit": "100",
            "X-RateLimit-Remaining": "0"
        },
        response: `{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Try again in 60 seconds"
}`
    },
    {
        code: 430,
        title: "Shopify Security Rejection",
        vendor: "Shopify",
        description: "Shopify blocked the request because it looked harmful. This protects the store from attacks.",
        example: "A bot sends strange requests to a Shopify store and gets 430.",
        whatToDo: "Check that your app sends normal, correct requests. For server calls to the Storefront API, include the buyer's IP address header.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><head><title>430 Shopify Security Rejection</title></head><body><h1>430 Shopify Security Rejection</h1></body></html>`
    },
    {
        code: 431,
        title: "Request Header Fields Too Large",
        description: "The request headers are too big. The most common reason is too many cookies or one very large cookie.",
        example: "GET /home is sent with a cookie bigger than 8 KB, and the server returns 431.",
        whatToDo: "Clear the cookies for the site and try again. If you own the site, store less data in cookies.",
        headers: {
            "Content-Type": "application/json",
            "Connection": "close"
        },
        response: `{
  "error": "Request Header Fields Too Large",
  "message": "The Cookie header exceeds 8 KB"
}`
    },
    {
        code: 440,
        title: "Login Time-out",
        vendor: "Microsoft IIS",
        description: "Your session has ended, and you must log in again. Microsoft's IIS web server uses this code.",
        example: "A user returns to an open Outlook web page after a long break and gets 440.",
        whatToDo: "Refresh the page and log in again.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><head><title>440 Login Time-out</title></head><body><h1>440 Login Time-out</h1></body></html>`
    },
    {
        code: 444,
        title: "No Response",
        vendor: "nginx",
        description: "nginx closed the connection without sending any answer. It is mostly used to block bad requests. You see this code only in the server logs, never in the browser.",
        example: "A bot sends requests to a server with an unknown domain name. The nginx rule 'return 444' drops them.",
        whatToDo: "If you are blocked by mistake, contact the site owner. If you own the server, look for 'return 444' in your nginx settings.",
        headers: {}
    },
    {
        code: 449,
        title: "Retry With",
        vendor: "Microsoft IIS",
        description: "The server needs more information before it can answer. Send the request again after you add it. Microsoft's IIS web server uses this code.",
        example: "A client sends a request without some required information, and the server asks it to try again with that information.",
        whatToDo: "Read the response to see what is missing, add it and send the request again.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Retry With",
  "message": "Retry the request with the required information"
}`
    },
    {
        code: 450,
        title: "Blocked by Windows Parental Controls",
        vendor: "Microsoft",
        description: "Windows Parental Controls blocked this page. The website itself is working.",
        example: "A child tries to open a games site that a parent has blocked in Windows.",
        whatToDo: "Ask the parent or the computer's admin to allow the site.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><head><title>450 Blocked by Windows Parental Controls</title></head><body><h1>450 Blocked by Windows Parental Controls</h1></body></html>`
    },
    {
        code: 451,
        title: "Unavailable For Legal Reasons",
        description: "The page is blocked for legal reasons, such as a court order or a law in your country. The number comes from the book 'Fahrenheit 451'.",
        example: "A news article is blocked in one country by a court order, so visitors there get 451.",
        whatToDo: "There is nothing to fix on your side. Read the response to see who asked for the block and why.",
        headers: {
            "Content-Type": "application/json",
            "Link": "<https://example.com/legal>; rel=\"blocked-by\""
        },
        response: `{
  "error": "Unavailable For Legal Reasons",
  "message": "Content blocked by court order in your region"
}`
    },
    {
        code: 460,
        title: "Client Closed Connection",
        vendor: "AWS",
        description: "The client closed the connection before the load balancer could answer. A load balancer shares traffic between servers. This code appears in the AWS load balancer logs.",
        example: "An app waits only 5 seconds, but the server needs 10. The app gives up, and the log shows 460.",
        whatToDo: "Make the client wait longer than the load balancer's idle timeout, or make the slow request faster.",
        headers: {}
    },
    {
        code: 463,
        title: "Too Many Forwarded IP Addresses",
        vendor: "AWS",
        description: "The X-Forwarded-For header has too many IP addresses. The AWS load balancer allows up to 30. Each proxy on the way adds one address.",
        example: "A request goes round between two proxies again and again. Each one adds an IP address until there are more than 30.",
        whatToDo: "Look for a proxy loop, and remove proxies that you do not need.",
        headers: {
            "Content-Type": "text/html",
            "Server": "awselb/2.0"
        },
        response: `<html><head><title>463 Too Many Forwarded IP Addresses</title></head><body><h1>463 Too Many Forwarded IP Addresses</h1></body></html>`
    },
    {
        code: 464,
        title: "Incompatible Protocol Versions",
        vendor: "AWS",
        description: "The client and the servers behind the AWS load balancer use different protocol versions, so the request cannot be passed on.",
        example: "A client sends an HTTP/1.1 request, but the servers behind the load balancer only accept gRPC.",
        whatToDo: "Send the request with the right protocol, or change the protocol version of the target group in AWS.",
        headers: {
            "Content-Type": "text/html",
            "Server": "awselb/2.0"
        },
        response: `<html><head><title>464 Incompatible Protocol Versions</title></head><body><h1>464 Incompatible Protocol Versions</h1></body></html>`
    },
    {
        code: 494,
        title: "Request Header Too Large",
        vendor: "nginx",
        description: "The request headers are too big for nginx. The most common reason is a large cookie. By default, nginx shows this to the client as 400.",
        example: "A browser sends very large cookies, and nginx answers 'Request Header Or Cookie Too Large'.",
        whatToDo: "Clear the cookies for the site. If you own the server, increase large_client_header_buffers in nginx.",
        headers: {
            "Content-Type": "text/html",
            "Server": "nginx"
        },
        response: `<html><head><title>400 Request Header Or Cookie Too Large</title></head><body><h1>400 Request Header Or Cookie Too Large</h1></body></html>`
    },
    {
        code: 495,
        title: "SSL Certificate Error",
        vendor: "nginx",
        description: "The client sent a certificate, but nginx could not accept it. It may be expired or not trusted. By default, nginx shows this to the client as 400.",
        example: "A company app connects with an expired client certificate.",
        whatToDo: "Use a valid client certificate from a trusted issuer. On the server, check the ssl_client_certificate setting.",
        headers: {
            "Content-Type": "text/html",
            "Server": "nginx"
        },
        response: `<html><head><title>400 The SSL certificate error</title></head><body><h1>400 The SSL certificate error</h1></body></html>`
    },
    {
        code: 496,
        title: "SSL Certificate Required",
        vendor: "nginx",
        description: "The server needs a client certificate, but the client did not send one. By default, nginx shows this to the client as 400.",
        example: "A user opens a private company site without installing the required certificate.",
        whatToDo: "Install the client certificate and choose it when the browser asks.",
        headers: {
            "Content-Type": "text/html",
            "Server": "nginx"
        },
        response: `<html><head><title>400 No required SSL certificate was sent</title></head><body><h1>400 No required SSL certificate was sent</h1></body></html>`
    },
    {
        code: 497,
        title: "HTTP Request Sent to HTTPS Port",
        vendor: "nginx",
        description: "The client sent a normal HTTP request to a port that only accepts HTTPS. By default, nginx shows this to the client as 400.",
        example: "A user opens http://example.com:443 instead of https://example.com.",
        whatToDo: "Change http:// to https:// in the URL. If you own the server, redirect HTTP traffic to HTTPS.",
        headers: {
            "Content-Type": "text/html",
            "Server": "nginx"
        },
        response: `<html><head><title>400 The plain HTTP request was sent to HTTPS port</title></head><body><h1>400 The plain HTTP request was sent to HTTPS port</h1></body></html>`
    },
    {
        code: 498,
        title: "Invalid Token",
        vendor: "ArcGIS Server",
        description: "The access token is wrong or has expired. ArcGIS Server, a tool for maps, uses this code. The standard code for this is 401.",
        example: "A map app asks ArcGIS Server for data with a token that expired an hour ago.",
        whatToDo: "Get a new token and send the request again.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Invalid Token",
  "message": "The token is expired or invalid"
}`
    },
    {
        code: 499,
        title: "Client Closed Request",
        vendor: "nginx",
        description: "The client closed the connection before nginx could answer. You see this code only in the server logs. ArcGIS Server uses the same number for 'Token Required'.",
        example: "A user closes the browser tab while a slow page is still loading. The nginx log shows 499.",
        whatToDo: "If you see it often, your server may be too slow. Speed up slow requests, and check the client or proxy timeout.",
        headers: {}
    },
    {
        code: 500,
        title: "Internal Server Error",
        claude: "api_error: something went wrong on Anthropic's side. Try again after a short wait.",
        description: "Something went wrong on the server, and it has no better code to describe it. The problem is not in your browser.",
        example: "GET /orders fails because the server code has a bug, so the server returns 500.",
        whatToDo: "Try again later. If you own the server, look at the error logs to find the real cause.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "requestId": "req_8f3a2c"
}`
    },
    {
        code: 501,
        title: "Not Implemented",
        description: "The server does not know how to do what you asked. It does not support this method for any page.",
        example: "A client sends a PATCH request to a simple server that only supports GET and HEAD.",
        whatToDo: "Use a method the server supports. If the method works on other pages but not on this one, the right code is 405.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Not Implemented",
  "message": "The PATCH method is not supported"
}`
    },
    {
        code: 502,
        title: "Bad Gateway",
        description: "A server in the middle, such as a proxy, asked another server for the page and got a bad answer.",
        example: "nginx passes a request to an app that has crashed. nginx gets no valid answer and returns 502.",
        whatToDo: "Refresh the page after a minute. If you own the site, check that the app behind the proxy is running and that the port is right.",
        headers: {
            "Content-Type": "application/json",
            "Server": "nginx"
        },
        response: `{
  "error": "Bad Gateway",
  "message": "Received an invalid response from the upstream server"
}`
    },
    {
        code: 503,
        title: "Service Unavailable",
        description: "The server cannot answer now. It is too busy or down for maintenance. This is normally temporary.",
        example: "A shop closes its site for one hour to update it and returns 503.",
        whatToDo: "Wait and try again. Check the Retry-After header. If you own the site, use 503 during maintenance so search engines know to come back later.",
        headers: {
            "Content-Type": "application/json",
            "Retry-After": "120"
        },
        response: `{
  "error": "Service Unavailable",
  "message": "The service is down for maintenance"
}`
    },
    {
        code: 504,
        title: "Gateway Timeout",
        claude: "timeout_error: the request took too long. Use streaming for long requests.",
        description: "A server in the middle, such as a proxy, asked another server for the page, but the answer took too long.",
        example: "nginx waits 60 seconds for a slow report from the app and then returns 504.",
        whatToDo: "Try again later. If you own the site, speed up the slow request or increase the proxy timeout.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Gateway Timeout",
  "message": "The upstream server did not respond in time"
}`
    },
    {
        code: 505,
        title: "HTTP Version Not Supported",
        description: "The server does not support the HTTP version used in the request.",
        example: "A client sends a request with a version the server does not know, such as HTTP/4.0.",
        whatToDo: "Use a common version, such as HTTP/1.1 or HTTP/2. Also check the first line of the request for mistakes.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "HTTP Version Not Supported",
  "message": "This server supports HTTP/1.1 and HTTP/2"
}`
    },
    {
        code: 506,
        title: "Variant Also Negotiates",
        description: "The server is set up incorrectly. It tries to choose the best version of a page, but the chosen version asks it to choose again. This code is very rare.",
        example: "A page has an English and a French version. The server chooses the English one, but that one is also set up to choose a version.",
        whatToDo: "If you own the server, check the content negotiation settings. Visitors cannot fix this.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Variant Also Negotiates",
  "message": "Server misconfiguration: content negotiation is circular"
}`
    },
    {
        code: 507,
        title: "Insufficient Storage",
        description: "The server does not have enough space to save your data. It comes from WebDAV (an HTTP extension for managing files).",
        example: "A user uploads a file to online storage, but the disk is full.",
        whatToDo: "Delete files you do not need or buy more space, then try again. If you own the server, check the free disk space.",
        payload: `(large file upload)`,
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Insufficient Storage",
  "message": "Not enough storage space to complete the request"
}`
    },
    {
        code: 508,
        title: "Loop Detected",
        description: "The server found an endless loop while working on the request, so it stopped. It comes from WebDAV (an HTTP extension for managing files). Some web hosts also use 508 when a site uses too much CPU or memory.",
        example: "A WebDAV client asks for everything inside a folder. One of its subfolders points back to the first folder, so the list would never end.",
        whatToDo: "Remove the link that creates the loop. On shared hosting, check whether your site has reached its resource limit.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Loop Detected",
  "message": "An infinite loop was detected while processing the request"
}`
    },
    {
        code: 509,
        title: "Bandwidth Limit Exceeded",
        vendor: "Web hosts",
        description: "The website has used all the data transfer that its hosting plan allows. Some web hosts and control panels, such as cPanel, use this code.",
        example: "A small site becomes popular and uses its whole monthly limit. Visitors now see 509.",
        whatToDo: "Visitors must wait. If you own the site, upgrade your plan, make images smaller or use a CDN.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><head><title>509 Bandwidth Limit Exceeded</title></head><body><h1>509 Bandwidth Limit Exceeded</h1></body></html>`
    },
    {
        code: 510,
        title: "Not Extended",
        description: "The request does not include an extension that the server needs. The standard behind this code is now obsolete, so you will almost never see it.",
        example: "A server needs an extra HTTP extension to answer, but the client did not include it.",
        whatToDo: "Read the response to see which extension is needed. Do not use this code in new projects.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Not Extended",
  "message": "The request must include the extension declaration this resource requires"
}`
    },
    {
        code: 511,
        title: "Network Authentication Required",
        description: "You must log in to the network before you can use the internet. The Wi-Fi network sends this, not the website you want to visit.",
        example: "You connect to hotel Wi-Fi and open a website. The network sends you to its login page first.",
        whatToDo: "Open the Wi-Fi login page and sign in or accept the terms. Then load the website again.",
        headers: {
            "Content-Type": "text/html"
        },
        response: `<html><body>Please sign in to the network: <a href="https://wifi.example.com/login">Sign in</a></body></html>`
    },
    {
        code: 520,
        title: "Web Server Returned an Unknown Error",
        vendor: "Cloudflare",
        description: "Cloudflare got an empty or strange answer from the website's server. Cloudflare sits between visitors and that server.",
        example: "The website's app crashes in the middle of a request, so Cloudflare gets an empty answer.",
        whatToDo: "If you own the site, check the server's error logs for crashes. Also check for very large headers or cookies.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 520</h1><p>Web server is returning an unknown error</p></body></html>`
    },
    {
        code: 521,
        title: "Web Server Is Down",
        vendor: "Cloudflare",
        description: "The website's server refused the connection from Cloudflare. The server may be off, or its firewall may be blocking Cloudflare.",
        example: "The web server is stopped, so Cloudflare cannot connect and shows 521.",
        whatToDo: "If you own the site, make sure the web server is running and that its firewall allows Cloudflare's IP addresses.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 521</h1><p>Web server is down</p></body></html>`
    },
    {
        code: 522,
        title: "Connection Timed Out",
        vendor: "Cloudflare",
        description: "Cloudflare tried to connect to the website's server, but the server did not answer in time.",
        example: "The website's server is overloaded and does not answer Cloudflare.",
        whatToDo: "If you own the site, check that the server is online and not overloaded. Allow Cloudflare's IP addresses, and check the server's IP address in your DNS settings.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 522</h1><p>Connection timed out</p></body></html>`
    },
    {
        code: 523,
        title: "Origin Is Unreachable",
        vendor: "Cloudflare",
        description: "Cloudflare cannot find a network path to the website's server. The server's IP address may be wrong.",
        example: "A site moves to a new server, but the DNS settings in Cloudflare still have the old IP address.",
        whatToDo: "If you own the site, correct the server's IP address in the Cloudflare DNS settings. Then ask your host about network problems.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 523</h1><p>Origin is unreachable</p></body></html>`
    },
    {
        code: 524,
        title: "A Timeout Occurred",
        vendor: "Cloudflare",
        description: "Cloudflare connected to the website's server, but the server took too long to answer. By default, Cloudflare waits about two minutes.",
        example: "GET /reports/export runs a very slow database query, and Cloudflare stops waiting.",
        whatToDo: "If you own the site, make the request faster, or run the job in the background and let the client check its progress.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 524</h1><p>A timeout occurred</p></body></html>`
    },
    {
        code: 525,
        title: "SSL Handshake Failed",
        vendor: "Cloudflare",
        description: "Cloudflare and the website's server could not start a secure connection. The SSL/TLS handshake failed.",
        example: "The website's server only supports an old TLS version that Cloudflare does not accept for this site.",
        whatToDo: "If you own the site, check that the server has a certificate for this domain and supports modern TLS versions.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 525</h1><p>SSL handshake failed</p></body></html>`
    },
    {
        code: 526,
        title: "Invalid SSL Certificate",
        vendor: "Cloudflare",
        description: "Cloudflare does not trust the SSL certificate on the website's server. It may be expired, made for another domain or not from a trusted issuer.",
        example: "The server's certificate expired yesterday, and Cloudflare is set to 'Full (strict)' mode.",
        whatToDo: "If you own the site, install a valid certificate or a free Cloudflare Origin CA certificate.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 526</h1><p>Invalid SSL certificate</p></body></html>`
    },
    {
        code: 527,
        title: "Railgun Error",
        vendor: "Cloudflare",
        description: "The connection to Railgun failed. Railgun was a Cloudflare tool for making websites faster. This is an old code that is no longer in Cloudflare's list of errors.",
        example: "A firewall blocks the connection between Cloudflare and the website's Railgun software.",
        whatToDo: "If you still have Railgun on your server, remove it.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 527</h1><p>Railgun error</p></body></html>`
    },
    {
        code: 529,
        title: "Site Is Overloaded",
        vendor: "Claude API, SSL Labs",
        claude: "overloaded_error: the Claude API is very busy. Wait, then try again with longer waits each time. The official SDKs retry this for you.",
        description: "The service has too much traffic now and cannot answer. The Claude API and the SSL Labs API use this code. It is similar to 503.",
        example: "An app calls the Claude API at a very busy time and gets 529.",
        whatToDo: "Wait and try again. Wait a little longer after each failed try.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Site Is Overloaded",
  "message": "The service is overloaded. Try again later"
}`
    },
    {
        code: 530,
        title: "Origin DNS Error",
        vendor: "Cloudflare",
        description: "Cloudflare cannot find the address of the website's server. The page also shows a second code that starts with 1, which gives the real reason. The host Pantheon uses 530 for sites that are frozen because nobody used them.",
        example: "The server's domain name in Cloudflare is wrong. The visitor sees 530 together with error 1016.",
        whatToDo: "Look for the 1xxx code on the page and fix that problem. Start with the DNS settings.",
        headers: {
            "Content-Type": "text/html",
            "Server": "cloudflare",
            "CF-RAY": "8f3a2c1d4e5b6a7c-AMS"
        },
        response: `<html><body><h1>Error 1016</h1><p>Origin DNS error</p></body></html>`
    },
    {
        code: 540,
        title: "Temporarily Disabled",
        vendor: "Shopify",
        description: "Shopify has turned off this API address for a short time. It should be back soon.",
        example: "An app calls a Shopify API address that is turned off for a short time.",
        whatToDo: "Wait and try again later. Check the Shopify status page for news.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Temporarily Disabled",
  "message": "This endpoint is temporarily disabled"
}`
    },
    {
        code: 561,
        title: "Unauthorized (Identity Provider Error)",
        vendor: "AWS",
        description: "The AWS load balancer tried to log the user in, but the login service returned an error.",
        example: "A company app uses the load balancer for login. The login service has a problem, so the user sees 561.",
        whatToDo: "If you own the app, find the error reason in the load balancer's access logs. Then check the login settings, such as the client ID and secret.",
        headers: {
            "Content-Type": "text/html",
            "Server": "awselb/2.0"
        },
        response: `<html><head><title>561 Unauthorized</title></head><body><h1>561 Unauthorized</h1></body></html>`
    },
    {
        code: 598,
        title: "Network Read Timeout Error",
        vendor: "Some proxies",
        description: "A proxy connected to the server behind it, but the answer took too long to arrive. This is an informal code used by some proxies. The standard code for this is 504.",
        example: "A proxy sends a request to a server and waits, but no data comes back in time.",
        whatToDo: "Try again later. If you own the proxy, check the slow server and increase the read timeout.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Network Read Timeout Error",
  "message": "Timed out reading from the upstream server"
}`
    },
    {
        code: 599,
        title: "Network Connect Timeout Error",
        vendor: "Some proxies",
        description: "A proxy could not connect to the server behind it in time. This is an informal code used by some proxies. The standard code for this is 504.",
        example: "A proxy tries to reach a server that is switched off, and the connection times out.",
        whatToDo: "Check that the server is running and that the proxy can reach it.",
        headers: {
            "Content-Type": "application/json"
        },
        response: `{
  "error": "Network Connect Timeout Error",
  "message": "Timed out connecting to the upstream server"
}`
    }
];
export default statusCodes