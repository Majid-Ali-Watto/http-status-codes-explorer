# HTTP Status Codes Explorer

An interactive web application for exploring HTTP status codes, their meanings, descriptions, and examples. This project is built with **React**, **Next.js**, and **TypeScript**, offering a clean and responsive UI for developers and learners.

---

## Features

-   **Search HTTP Codes**: Filter status codes by number, name, vendor or any word in the description.
-   **Download as PDF**: Export filtered HTTP status codes in a table format as a PDF file.
-   **A Page for Every Code**: Each code has its own page, such as `/status/404`, with an example and a tip on what to do.
-   **Simple English**: Every description is short and easy to read. Unofficial codes show who uses them.
-   **Responsive Design**: Fully optimized for all screen sizes, including mobile devices.
-   **Expandable Descriptions**: Click to expand and view detailed information about each HTTP code.

---

## Technologies Used

-   **Frontend**: React, Next.js, TypeScript
-   **Styling**: Tailwind CSS
-   **PDF Generation**: `jspdf` for creating downloadable PDFs

### List of Http Status Codes

##### Informational responses (100-199)

     code: 100,
     title: "Continue",
     description: "The server has received the request headers and nothing is wrong so far. The client can now send the request body. This saves time with large uploads, because the server can say no before the body is sent.",
     example: "A client wants to upload a big file. It first sends the headers with 'Expect: 100-continue' and waits. The server answers 100, so the client sends the file.",
     whatToDo: "Nothing to fix. Your HTTP client normally handles this for you and then waits for the final response."

---

     code: 101,
     title: "Switching Protocols",
     description: "The client asked to switch to another protocol, and the server agreed. From now on, both sides use the new protocol on the same connection.",
     example: "A chat app opens a WebSocket. The browser sends 'Upgrade: websocket' and the server answers 101.",
     whatToDo: "Nothing to fix. If a WebSocket does not connect, check that your proxy passes on the Upgrade and Connection headers."

---

     code: 102,
     title: "Processing",
     description: "The server has received the request and is still working on it. It sends this so the client does not give up waiting. It comes from WebDAV (an HTTP extension for managing files) and is rarely used today.",
     example: "A WebDAV client asks for the details of a very large folder. The server sends 102 while it prepares the answer.",
     whatToDo: "Keep waiting for the final response. For long jobs in a new API, return 202 Accepted instead."

---

     code: 103,
     title: "Early Hints",
     description: "The server sends some headers early, before the full response is ready. The browser can start loading files such as CSS and fonts while it waits, so the page opens faster.",
     example: "A page takes one second to build. The server first sends 103 with links to the CSS and JavaScript files, then sends the page with 200 OK.",
     whatToDo: "Nothing to fix. Use it to speed up slow pages by listing the most important files in Link headers."

---

     code: 104,
     title: "Upload Resumption Supported",
     description: "The server supports uploads that can be continued after a break. It tells the client which URL to use if the connection is lost. This code is new and only has a temporary registration, so it may still change.",
     example: "A client starts uploading a large video. The server sends 104 with an upload URL. If the connection drops, the client continues from where it stopped.",
     whatToDo: "Save the URL from the Location header and use it to continue the upload if the connection breaks."

##### Successful responses (200-299)

     code: 200,
     title: "OK",
     description: "The request worked. What you get back depends on the method: GET returns the data you asked for, and POST returns the result of the action.",
     example: "GET /users returns the list of users.",
     whatToDo: "Nothing to fix. When you build an API, do not return 200 for errors. Use a 4xx or 5xx code so clients can see that something failed."

---

     code: 201,
     title: "Created",
     description: "The request worked and the server created something new. The Location header usually gives the URL of the new item.",
     example: "POST /users creates a new user. The response includes the new user and its URL, /users/124.",
     whatToDo: "Read the new item's ID or URL from the response. In your own API, use 201 instead of 200 when something is created."

---

     code: 202,
     title: "Accepted",
     description: "The server has accepted the request but has not finished the work yet. The work will run later, and it may still fail.",
     example: "POST /reports asks for a monthly report. The server puts the job in a queue and answers 202 with a job ID.",
     whatToDo: "Do not treat this as finished. Check the job URL from time to time, or wait for a notification."

---

     code: 203,
     title: "Non-Authoritative Information",
     description: "The request worked, but a proxy between you and the server changed the response. The content may be different from what the original server sent.",
     example: "A company proxy changes the data in an API response before passing it on, so it returns 203 instead of 200.",
     whatToDo: "If you need the exact original data, send the request to the server without the proxy."

---

     code: 204,
     title: "No Content",
     description: "The request worked and there is nothing to send back. The response has no body.",
     example: "DELETE /users/123 deletes the user and returns 204 with an empty response.",
     whatToDo: "Do not try to read or parse the body, because it is empty. Calling response.json() on a 204 causes an error."

---

     code: 205,
     title: "Reset Content",
     description: "The request worked, and the client should reset the page or form that sent it. The response has no body.",
     example: "A user submits a data entry form. The server answers 205 so the form is cleared and ready for the next entry.",
     whatToDo: "Clear the form in your own code. Browsers do not reset it for you."

---

     code: 206,
     title: "Partial Content",
     description: "The server is sending only one part of a file, because the client asked for that part with a Range header. This is used to continue downloads and to jump to a point in a video.",
     example: "A video player asks for the first 1024 bytes with 'Range: bytes=0-1023'. The server sends only those bytes.",
     whatToDo: "Use the Content-Range header to see which part you have, then ask for the next part."

---

     code: 207,
     title: "Multi-Status",
     description: "The response contains several results, one for each item. Some items may have worked and others may have failed. It comes from WebDAV (an HTTP extension for managing files).",
     example: "A client asks about two files in one request. One returns 200 OK and the other returns 403 Forbidden, all inside one 207 response.",
     whatToDo: "Do not assume that everything worked. Read the status of each item in the response body."

---

     code: 208,
     title: "Already Reported",
     description: "This is used inside a 207 Multi-Status response. It means this folder was already listed earlier in the same response, so its contents are not repeated.",
     example: "The same folder can be reached by two paths. The server lists it fully the first time and marks it 208 the second time.",
     whatToDo: "Nothing to fix. Use the details given earlier in the same response."

---

     code: 218,
     title: "This is fine",
     vendor: "Apache",
     description: "This is an informal code linked to the Apache web server. It lets a backend's own error page reach the user, instead of being replaced by Apache's error page.",
     example: "A backend behind Apache returns 218 with its own error page. Apache passes the page on without changing it.",
     whatToDo: "Do not use it in new projects. Return the correct 4xx or 5xx code and change the proxy settings instead."

---

     code: 226,
     title: "IM Used",
     description: "The server sends only what has changed since the version the client already has, not the whole file. IM stands for 'instance manipulation'. This code is very rare.",
     example: "A client has version 1 of a page and asks for the changes. The server sends only the difference between version 1 and version 2.",
     whatToDo: "Apply the changes to your saved copy. If your client does not support this, do not send the A-IM header."

##### Redirection messages (300-399)

     code: 300,
     title: "Multiple Choices",
     description: "There is more than one version of what you asked for, and you can choose one. The server may suggest its favourite in the Location header.",
     example: "GET /downloads/app can return a .zip or a .tar.gz file. The server sends a list with both links.",
     whatToDo: "Pick one of the links in the response and request it directly."

---

     code: 301,
     title: "Moved Permanently",
     description: "The page has moved to a new URL for good. Browsers and search engines should use the new URL from now on. Some clients change a POST request to GET when they follow it.",
     example: "A website moves /old-page to /new-page. Visitors to the old URL are sent to the new one.",
     whatToDo: "Update your links to the new URL. For SEO, use 301 or 308 when a page moves for good, so search engines move its ranking to the new URL."

---

     code: 302,
     title: "Found",
     description: "The page is at a different URL for now. Keep using the original URL in the future, because the move is temporary. Some clients change a POST request to GET when they follow it.",
     example: "A visitor opens /dashboard without logging in. The server sends them to /login.",
     whatToDo: "Nothing to fix for a short move. If the move is for good, use 301. If the method must stay the same, use 307."

---

     code: 303,
     title: "See Other",
     description: "The answer is at another URL, and you should get it with a GET request. It is often used after a form is sent, so that refreshing the page does not send the form again.",
     example: "A user sends a contact form with POST /submit. The server redirects the browser to GET /status/42.",
     whatToDo: "Follow the Location header with a GET request. In your own app, use it to redirect after a form is submitted."

---

     code: 304,
     title: "Not Modified",
     description: "The page has not changed since your last visit, so the server does not send it again. The browser uses the copy it already saved. This saves time and data.",
     example: "A browser asks for a logo it saved earlier and sends the saved ETag. The logo is the same, so the server answers 304 with no body.",
     whatToDo: "Nothing to fix. If you still see an old version, clear your cache or change the file name when the file changes."

---

     code: 305,
     title: "Use Proxy",
     description: "The server wanted the client to use a proxy to reach this page. This code is no longer used because it was a security risk, and modern browsers ignore it.",
     example: "An old server answers 305 with a proxy address in the Location header.",
     whatToDo: "Do not use it. Set up the proxy in the browser, the system or the network instead."

---

     code: 306,
     title: "Switch Proxy",
     description: "This code is no longer used. In an old draft it meant that the next requests should use a different proxy. The number is now reserved.",
     example: "You should not see this code in real life. No modern server sends it.",
     whatToDo: "Do not use it. If a server sends it, the server is probably set up incorrectly."

---

     code: 307,
     title: "Temporary Redirect",
     description: "The page is at a different URL for now. The client must repeat the same request there, with the same method and body. A POST stays a POST.",
     example: "POST /submit is moved to /v2/submit during maintenance. The client sends the same POST and the same data to the new URL.",
     whatToDo: "Keep using the original URL for future requests. Choose 307 instead of 302 when the method must not change."

---

     code: 308,
     title: "Permanent Redirect",
     description: "The page has moved to a new URL for good, and the client must keep the same method and body. It is like 301, but a POST always stays a POST.",
     example: "An API moves from /v1/users to /v2/users. A client that sends POST to the old URL repeats the same POST at the new one.",
     whatToDo: "Update your code and links to the new URL. Choose 308 instead of 301 when an API endpoint moves."

##### Client error responses (400-499)

     code: 400,
     title: "Bad Request",
     description: "The server cannot understand the request because something in it is wrong. Common reasons are broken JSON, a missing value or a badly formed URL.",
     example: "A client sends JSON with an extra comma. The server cannot read it and returns 400.",
     whatToDo: "Check the JSON, the URL and the headers. Do not send the same request again until you have fixed it. In a browser, clearing the site's cookies sometimes helps."

---

     code: 401,
     title: "Unauthorized",
     description: "You need to log in first. Your login details or token are missing, wrong or expired. The name says 'Unauthorized', but it really means 'not logged in'.",
     example: "GET /profile is sent without a token, so the server returns 401.",
     whatToDo: "Log in again, or send a valid token in the Authorization header. If you are logged in but not allowed, the code should be 403."

---

     code: 402,
     title: "Payment Required",
     description: "Payment is needed before you can continue. The HTTP standard keeps this code for future use, but some services already use it for unpaid plans or failed payments.",
     example: "A user on the free plan tries to use a paid feature, and the API returns 402.",
     whatToDo: "Check your plan, your balance and your payment method. Read the response body, because each service uses this code differently."

---

     code: 403,
     title: "Forbidden",
     description: "The server understood the request but will not allow it. You do not have permission. Logging in again with the same account will not help.",
     example: "A normal user opens the /admin page and gets 403.",
     whatToDo: "Ask the owner for access or use an account with permission. If it is your site, check the file permissions, user roles and firewall rules."

---

     code: 404,
     title: "Not Found",
     description: "The server cannot find the page or item you asked for. The URL may be wrong, or the page may have been moved or deleted.",
     example: "GET /nonexistent returns 404 because there is no such page.",
     whatToDo: "Check the URL for spelling mistakes. If you own the site, fix the broken links and redirect moved pages with 301."

---

     code: 405,
     title: "Method Not Allowed",
     description: "The URL exists, but it does not support the method you used, such as POST or DELETE. The Allow header lists the methods that work.",
     example: "POST /users/123 returns 405 because this URL only accepts GET, HEAD and OPTIONS.",
     whatToDo: "Look at the Allow header and use one of those methods. Also check that the URL is the right one."

---

     code: 406,
     title: "Not Acceptable",
     description: "The server cannot send the data in a format you accept. Your Accept header asks for something it does not have.",
     example: "A client asks for XML with 'Accept: application/xml', but the server only has JSON and CSV.",
     whatToDo: "Change the Accept header to a format the server supports, or use '*/*' to accept any format."

---

     code: 407,
     title: "Proxy Authentication Required",
     description: "You need to log in to the proxy before the request can go through. It is like 401, but it comes from the proxy and not from the website.",
     example: "An office network sends all traffic through a proxy. A request without the proxy username and password gets 407.",
     whatToDo: "Add the correct username and password to your proxy settings, or ask your network admin."

---

     code: 408,
     title: "Request Timeout",
     description: "The server waited for the full request, but it did not arrive in time. The server then closed the connection.",
     example: "A phone with a weak signal starts to send a form, but the data arrives too slowly. The server returns 408.",
     whatToDo: "Check your connection and send the request again. If it happens often on your server, increase the request timeout."

---

     code: 409,
     title: "Conflict",
     description: "The request does not fit with the current state of the data. For example, the item already exists or someone else has just changed it.",
     example: "POST /users with the username 'ada' returns 409 because that username is already taken.",
     whatToDo: "Get the latest data, solve the conflict (for example, choose another name) and send the request again."

---

     code: 410,
     title: "Gone",
     description: "The page was here before, but it has been removed for good. It is like 404, but it tells you clearly that the page is not coming back.",
     example: "GET /summer-sale-2020 returns 410 because the offer ended and the page was deleted.",
     whatToDo: "Remove your links to this page. If you own the site, use 410 to tell search engines that a page was removed on purpose."

---

     code: 411,
     title: "Length Required",
     description: "The server wants to know the size of the body before it accepts the request. The Content-Length header is missing.",
     example: "POST /upload is sent without a Content-Length header, so the server refuses it.",
     whatToDo: "Add a Content-Length header with the size of the body in bytes. Most HTTP clients can do this for you."

---

     code: 412,
     title: "Precondition Failed",
     description: "The request had a condition, and that condition is not true. This often protects you from overwriting changes made by someone else.",
     example: "A client sends PUT /documents/7 with 'If-Match: \"v6\"'. The document is already at version 7, so the server returns 412.",
     whatToDo: "Get the latest version and its new ETag, make your change again and send it with the new ETag."

---

     code: 413,
     title: "Content Too Large",
     description: "The data you sent is bigger than the server allows. This code was called 'Payload Too Large' before.",
     example: "POST /upload with a 50 MB file returns 413 because the limit is 10 MB.",
     whatToDo: "Send a smaller file, compress it or split it into parts. If you own the server, raise the limit (client_max_body_size in nginx)."

---

     code: 414,
     title: "URI Too Long",
     description: "The URL is too long for the server. This often happens when too much data is put in the URL.",
     example: "GET /search has thousands of IDs in the query string, and the server returns 414.",
     whatToDo: "Make the URL shorter, or send the data in the body with POST. Also check for a redirect loop that makes the URL longer each time."

---

     code: 415,
     title: "Unsupported Media Type",
     description: "The server does not support the format of the data you sent. The Content-Type header may be wrong or missing.",
     example: "POST /upload with an .exe file returns 415 because only PNG and JPEG images are accepted.",
     whatToDo: "Send a supported format and set the right Content-Type. For a JSON API, use 'Content-Type: application/json'."

---

     code: 416,
     title: "Range Not Satisfiable",
     description: "You asked for a part of a file that does not exist. For example, the start point is after the end of the file.",
     example: "A client asks for bytes from 200000, but the file is only 146515 bytes long.",
     whatToDo: "Read the real file size from the Content-Range header and ask for a valid part. For a broken download, delete the partial file and start again."

---

     code: 417,
     title: "Expectation Failed",
     description: "The request had an Expect header, and the server cannot do what it asks.",
     example: "A client sends an Expect header with a value the server does not know, so the server returns 417.",
     whatToDo: "Remove the Expect header and send the request again."

---

     code: 418,
     title: "I'm a teapot",
     description: "This code is a joke from 1 April 1998. A teapot is asked to make coffee, and it refuses. It is not a real error, but some sites use it for fun or to answer bots.",
     example: "A client asks a teapot to brew coffee. The teapot returns 418.",
     whatToDo: "Nothing to fix. Enjoy the joke, but do not use it for real errors in your API."

---

     code: 419,
     title: "Page Expired",
     vendor: "Laravel",
     description: "The page was open for too long, and its security token (CSRF token) is missing or expired. Laravel uses this token to check that a form really came from your site.",
     example: "A user leaves a form open for hours and then sends it. The session has ended, so Laravel returns 419.",
     whatToDo: "Refresh the page and send the form again. If you are the developer, add @csrf to the form and check your session settings."

---

     code: 420,
     title: "Enhance Your Calm",
     vendor: "Twitter",
     description: "You are sending too many requests, so slow down. The old Twitter API used this code. The standard code for this is 429. The Spring Framework also had a 420 code, called 'Method Failure'.",
     example: "An app calls the old Twitter search API too often and gets 420.",
     whatToDo: "Wait before you try again and send fewer requests. In your own API, use 429 instead."

---

     code: 421,
     title: "Misdirected Request",
     description: "The request reached a server that cannot answer for this website. This can happen when a browser reuses one connection for several domains.",
     example: "A browser reuses its connection to example.com to ask for api.example.org. That server does not handle this domain, so it returns 421.",
     whatToDo: "Try again with a new connection. If you own the server, check the domain names in your TLS certificate and server settings."

---

     code: 422,
     title: "Unprocessable Content",
     description: "The server can read the request, but the values in it are not valid. The format is correct, but the content is not. This code was called 'Unprocessable Entity' before.",
     example: "POST /users with an empty name and a wrong email address returns 422.",
     whatToDo: "Read the error messages in the response, correct those fields and send the request again."

---

     code: 423,
     title: "Locked",
     description: "The file or item is locked, so you cannot change it now. Someone else may be editing it.",
     example: "PUT /documents/7 returns 423 because another user has locked the document.",
     whatToDo: "Wait until the lock is removed, or ask the other user to close the file."

---

     code: 424,
     title: "Failed Dependency",
     description: "This action failed because another action that it needed failed first. It comes from WebDAV (an HTTP extension for managing files).",
     example: "POST /orders needs a payment first. The payment fails, so the order is not created and the server returns 424.",
     whatToDo: "Find the first action that failed and fix that one. Then send the request again."

---

     code: 425,
     title: "Too Early",
     description: "The request arrived very early, before the secure connection was fully ready. An attacker could copy and resend such a request, so the server refuses it to be safe.",
     example: "A browser reconnects and sends POST /transfers in the first message (TLS early data). The server returns 425.",
     whatToDo: "Send the request again after the secure connection is ready. Browsers normally do this for you."

---

     code: 426,
     title: "Upgrade Required",
     description: "The server will not answer over the current protocol. You must switch to the protocol named in the Upgrade header.",
     example: "A client opens a WebSocket URL with a normal HTTP request. The server returns 426 and asks for a WebSocket connection.",
     whatToDo: "Read the Upgrade header and connect again with that protocol. You may need to update your client."

---

     code: 428,
     title: "Precondition Required",
     description: "The server wants your request to include a condition, such as an If-Match header. This stops people from overwriting each other's changes by mistake.",
     example: "PUT /documents/7 is sent without an If-Match header, so the server returns 428.",
     whatToDo: "Get the item first, copy its ETag and send your change with that value in the If-Match header."

---

     code: 429,
     title: "Too Many Requests",
     description: "You sent too many requests in a short time. This is called rate limiting. The Retry-After header may tell you how long to wait.",
     example: "An app sends 101 requests in one minute, but the limit is 100. The last request gets 429.",
     whatToDo: "Wait for the time given in Retry-After, then try again. Send fewer requests, save results in a cache and wait longer after each failure."

---

     code: 430,
     title: "Shopify Security Rejection",
     vendor: "Shopify",
     description: "Shopify blocked the request because it looked harmful. This protects the store from attacks.",
     example: "A bot sends strange requests to a Shopify store and gets 430.",
     whatToDo: "Check that your app sends normal, correct requests. For server calls to the Storefront API, include the buyer's IP address header."

---

     code: 431,
     title: "Request Header Fields Too Large",
     description: "The request headers are too big. The most common reason is too many cookies or one very large cookie.",
     example: "GET /home is sent with a cookie bigger than 8 KB, and the server returns 431.",
     whatToDo: "Clear the cookies for the site and try again. If you own the site, store less data in cookies."

---

     code: 440,
     title: "Login Time-out",
     vendor: "Microsoft IIS",
     description: "Your session has ended, and you must log in again. Microsoft's IIS web server uses this code.",
     example: "A user returns to an open Outlook web page after a long break and gets 440.",
     whatToDo: "Refresh the page and log in again."

---

     code: 444,
     title: "No Response",
     vendor: "nginx",
     description: "nginx closed the connection without sending any answer. It is mostly used to block bad requests. You see this code only in the server logs, never in the browser.",
     example: "A bot sends requests to a server with an unknown domain name. The nginx rule 'return 444' drops them.",
     whatToDo: "If you are blocked by mistake, contact the site owner. If you own the server, look for 'return 444' in your nginx settings."

---

     code: 449,
     title: "Retry With",
     vendor: "Microsoft IIS",
     description: "The server needs more information before it can answer. Send the request again after you add it. Microsoft's IIS web server uses this code.",
     example: "A client sends a request without some required information, and the server asks it to try again with that information.",
     whatToDo: "Read the response to see what is missing, add it and send the request again."

---

     code: 450,
     title: "Blocked by Windows Parental Controls",
     vendor: "Microsoft",
     description: "Windows Parental Controls blocked this page. The website itself is working.",
     example: "A child tries to open a games site that a parent has blocked in Windows.",
     whatToDo: "Ask the parent or the computer's admin to allow the site."

---

     code: 451,
     title: "Unavailable For Legal Reasons",
     description: "The page is blocked for legal reasons, such as a court order or a law in your country. The number comes from the book 'Fahrenheit 451'.",
     example: "A news article is blocked in one country by a court order, so visitors there get 451.",
     whatToDo: "There is nothing to fix on your side. Read the response to see who asked for the block and why."

---

     code: 460,
     title: "Client Closed Connection",
     vendor: "AWS",
     description: "The client closed the connection before the load balancer could answer. A load balancer shares traffic between servers. This code appears in the AWS load balancer logs.",
     example: "An app waits only 5 seconds, but the server needs 10. The app gives up, and the log shows 460.",
     whatToDo: "Make the client wait longer than the load balancer's idle timeout, or make the slow request faster."

---

     code: 463,
     title: "Too Many Forwarded IP Addresses",
     vendor: "AWS",
     description: "The X-Forwarded-For header has too many IP addresses. The AWS load balancer allows up to 30. Each proxy on the way adds one address.",
     example: "A request goes round between two proxies again and again. Each one adds an IP address until there are more than 30.",
     whatToDo: "Look for a proxy loop, and remove proxies that you do not need."

---

     code: 464,
     title: "Incompatible Protocol Versions",
     vendor: "AWS",
     description: "The client and the servers behind the AWS load balancer use different protocol versions, so the request cannot be passed on.",
     example: "A client sends an HTTP/1.1 request, but the servers behind the load balancer only accept gRPC.",
     whatToDo: "Send the request with the right protocol, or change the protocol version of the target group in AWS."

---

     code: 494,
     title: "Request Header Too Large",
     vendor: "nginx",
     description: "The request headers are too big for nginx. The most common reason is a large cookie. By default, nginx shows this to the client as 400.",
     example: "A browser sends very large cookies, and nginx answers 'Request Header Or Cookie Too Large'.",
     whatToDo: "Clear the cookies for the site. If you own the server, increase large_client_header_buffers in nginx."

---

     code: 495,
     title: "SSL Certificate Error",
     vendor: "nginx",
     description: "The client sent a certificate, but nginx could not accept it. It may be expired or not trusted. By default, nginx shows this to the client as 400.",
     example: "A company app connects with an expired client certificate.",
     whatToDo: "Use a valid client certificate from a trusted issuer. On the server, check the ssl_client_certificate setting."

---

     code: 496,
     title: "SSL Certificate Required",
     vendor: "nginx",
     description: "The server needs a client certificate, but the client did not send one. By default, nginx shows this to the client as 400.",
     example: "A user opens a private company site without installing the required certificate.",
     whatToDo: "Install the client certificate and choose it when the browser asks."

---

     code: 497,
     title: "HTTP Request Sent to HTTPS Port",
     vendor: "nginx",
     description: "The client sent a normal HTTP request to a port that only accepts HTTPS. By default, nginx shows this to the client as 400.",
     example: "A user opens http://example.com:443 instead of https://example.com.",
     whatToDo: "Change http:// to https:// in the URL. If you own the server, redirect HTTP traffic to HTTPS."

---

     code: 498,
     title: "Invalid Token",
     vendor: "ArcGIS Server",
     description: "The access token is wrong or has expired. ArcGIS Server, a tool for maps, uses this code. The standard code for this is 401.",
     example: "A map app asks ArcGIS Server for data with a token that expired an hour ago.",
     whatToDo: "Get a new token and send the request again."

---

     code: 499,
     title: "Client Closed Request",
     vendor: "nginx",
     description: "The client closed the connection before nginx could answer. You see this code only in the server logs. ArcGIS Server uses the same number for 'Token Required'.",
     example: "A user closes the browser tab while a slow page is still loading. The nginx log shows 499.",
     whatToDo: "If you see it often, your server may be too slow. Speed up slow requests, and check the client or proxy timeout."

##### Server error responses (500-599)

     code: 500,
     title: "Internal Server Error",
     description: "Something went wrong on the server, and it has no better code to describe it. The problem is not in your browser.",
     example: "GET /orders fails because the server code has a bug, so the server returns 500.",
     whatToDo: "Try again later. If you own the server, look at the error logs to find the real cause."

---

     code: 501,
     title: "Not Implemented",
     description: "The server does not know how to do what you asked. It does not support this method for any page.",
     example: "A client sends a PATCH request to a simple server that only supports GET and HEAD.",
     whatToDo: "Use a method the server supports. If the method works on other pages but not on this one, the right code is 405."

---

     code: 502,
     title: "Bad Gateway",
     description: "A server in the middle, such as a proxy, asked another server for the page and got a bad answer.",
     example: "nginx passes a request to an app that has crashed. nginx gets no valid answer and returns 502.",
     whatToDo: "Refresh the page after a minute. If you own the site, check that the app behind the proxy is running and that the port is right."

---

     code: 503,
     title: "Service Unavailable",
     description: "The server cannot answer now. It is too busy or down for maintenance. This is normally temporary.",
     example: "A shop closes its site for one hour to update it and returns 503.",
     whatToDo: "Wait and try again. Check the Retry-After header. If you own the site, use 503 during maintenance so search engines know to come back later."

---

     code: 504,
     title: "Gateway Timeout",
     description: "A server in the middle, such as a proxy, asked another server for the page, but the answer took too long.",
     example: "nginx waits 60 seconds for a slow report from the app and then returns 504.",
     whatToDo: "Try again later. If you own the site, speed up the slow request or increase the proxy timeout."

---

     code: 505,
     title: "HTTP Version Not Supported",
     description: "The server does not support the HTTP version used in the request.",
     example: "A client sends a request with a version the server does not know, such as HTTP/4.0.",
     whatToDo: "Use a common version, such as HTTP/1.1 or HTTP/2. Also check the first line of the request for mistakes."

---

     code: 506,
     title: "Variant Also Negotiates",
     description: "The server is set up incorrectly. It tries to choose the best version of a page, but the chosen version asks it to choose again. This code is very rare.",
     example: "A page has an English and a French version. The server chooses the English one, but that one is also set up to choose a version.",
     whatToDo: "If you own the server, check the content negotiation settings. Visitors cannot fix this."

---

     code: 507,
     title: "Insufficient Storage",
     description: "The server does not have enough space to save your data. It comes from WebDAV (an HTTP extension for managing files).",
     example: "A user uploads a file to online storage, but the disk is full.",
     whatToDo: "Delete files you do not need or buy more space, then try again. If you own the server, check the free disk space."

---

     code: 508,
     title: "Loop Detected",
     description: "The server found an endless loop while working on the request, so it stopped. It comes from WebDAV (an HTTP extension for managing files). Some web hosts also use 508 when a site uses too much CPU or memory.",
     example: "A WebDAV client asks for everything inside a folder. One of its subfolders points back to the first folder, so the list would never end.",
     whatToDo: "Remove the link that creates the loop. On shared hosting, check whether your site has reached its resource limit."

---

     code: 509,
     title: "Bandwidth Limit Exceeded",
     vendor: "Web hosts",
     description: "The website has used all the data transfer that its hosting plan allows. Some web hosts and control panels, such as cPanel, use this code.",
     example: "A small site becomes popular and uses its whole monthly limit. Visitors now see 509.",
     whatToDo: "Visitors must wait. If you own the site, upgrade your plan, make images smaller or use a CDN."

---

     code: 510,
     title: "Not Extended",
     description: "The request does not include an extension that the server needs. The standard behind this code is now obsolete, so you will almost never see it.",
     example: "A server needs an extra HTTP extension to answer, but the client did not include it.",
     whatToDo: "Read the response to see which extension is needed. Do not use this code in new projects."

---

     code: 511,
     title: "Network Authentication Required",
     description: "You must log in to the network before you can use the internet. The Wi-Fi network sends this, not the website you want to visit.",
     example: "You connect to hotel Wi-Fi and open a website. The network sends you to its login page first.",
     whatToDo: "Open the Wi-Fi login page and sign in or accept the terms. Then load the website again."

---

     code: 520,
     title: "Web Server Returned an Unknown Error",
     vendor: "Cloudflare",
     description: "Cloudflare got an empty or strange answer from the website's server. Cloudflare sits between visitors and that server.",
     example: "The website's app crashes in the middle of a request, so Cloudflare gets an empty answer.",
     whatToDo: "If you own the site, check the server's error logs for crashes. Also check for very large headers or cookies."

---

     code: 521,
     title: "Web Server Is Down",
     vendor: "Cloudflare",
     description: "The website's server refused the connection from Cloudflare. The server may be off, or its firewall may be blocking Cloudflare.",
     example: "The web server is stopped, so Cloudflare cannot connect and shows 521.",
     whatToDo: "If you own the site, make sure the web server is running and that its firewall allows Cloudflare's IP addresses."

---

     code: 522,
     title: "Connection Timed Out",
     vendor: "Cloudflare",
     description: "Cloudflare tried to connect to the website's server, but the server did not answer in time.",
     example: "The website's server is overloaded and does not answer Cloudflare.",
     whatToDo: "If you own the site, check that the server is online and not overloaded. Allow Cloudflare's IP addresses, and check the server's IP address in your DNS settings."

---

     code: 523,
     title: "Origin Is Unreachable",
     vendor: "Cloudflare",
     description: "Cloudflare cannot find a network path to the website's server. The server's IP address may be wrong.",
     example: "A site moves to a new server, but the DNS settings in Cloudflare still have the old IP address.",
     whatToDo: "If you own the site, correct the server's IP address in the Cloudflare DNS settings. Then ask your host about network problems."

---

     code: 524,
     title: "A Timeout Occurred",
     vendor: "Cloudflare",
     description: "Cloudflare connected to the website's server, but the server took too long to answer. By default, Cloudflare waits about two minutes.",
     example: "GET /reports/export runs a very slow database query, and Cloudflare stops waiting.",
     whatToDo: "If you own the site, make the request faster, or run the job in the background and let the client check its progress."

---

     code: 525,
     title: "SSL Handshake Failed",
     vendor: "Cloudflare",
     description: "Cloudflare and the website's server could not start a secure connection. The SSL/TLS handshake failed.",
     example: "The website's server only supports an old TLS version that Cloudflare does not accept for this site.",
     whatToDo: "If you own the site, check that the server has a certificate for this domain and supports modern TLS versions."

---

     code: 526,
     title: "Invalid SSL Certificate",
     vendor: "Cloudflare",
     description: "Cloudflare does not trust the SSL certificate on the website's server. It may be expired, made for another domain or not from a trusted issuer.",
     example: "The server's certificate expired yesterday, and Cloudflare is set to 'Full (strict)' mode.",
     whatToDo: "If you own the site, install a valid certificate or a free Cloudflare Origin CA certificate."

---

     code: 527,
     title: "Railgun Error",
     vendor: "Cloudflare",
     description: "The connection to Railgun failed. Railgun was a Cloudflare tool for making websites faster. This is an old code that is no longer in Cloudflare's list of errors.",
     example: "A firewall blocks the connection between Cloudflare and the website's Railgun software.",
     whatToDo: "If you still have Railgun on your server, remove it."

---

     code: 529,
     title: "Site Is Overloaded",
     vendor: "Claude API, SSL Labs",
     description: "The service has too much traffic now and cannot answer. The Claude API and the SSL Labs API use this code. It is similar to 503.",
     example: "An app calls the Claude API at a very busy time and gets 529.",
     whatToDo: "Wait and try again. Wait a little longer after each failed try."

---

     code: 530,
     title: "Origin DNS Error",
     vendor: "Cloudflare",
     description: "Cloudflare cannot find the address of the website's server. The page also shows a second code that starts with 1, which gives the real reason. The host Pantheon uses 530 for sites that are frozen because nobody used them.",
     example: "The server's domain name in Cloudflare is wrong. The visitor sees 530 together with error 1016.",
     whatToDo: "Look for the 1xxx code on the page and fix that problem. Start with the DNS settings."

---

     code: 540,
     title: "Temporarily Disabled",
     vendor: "Shopify",
     description: "Shopify has turned off this API address for a short time. It should be back soon.",
     example: "An app calls a Shopify API address that is turned off for a short time.",
     whatToDo: "Wait and try again later. Check the Shopify status page for news."

---

     code: 561,
     title: "Unauthorized (Identity Provider Error)",
     vendor: "AWS",
     description: "The AWS load balancer tried to log the user in, but the login service returned an error.",
     example: "A company app uses the load balancer for login. The login service has a problem, so the user sees 561.",
     whatToDo: "If you own the app, find the error reason in the load balancer's access logs. Then check the login settings, such as the client ID and secret."

---

     code: 598,
     title: "Network Read Timeout Error",
     vendor: "Some proxies",
     description: "A proxy connected to the server behind it, but the answer took too long to arrive. This is an informal code used by some proxies. The standard code for this is 504.",
     example: "A proxy sends a request to a server and waits, but no data comes back in time.",
     whatToDo: "Try again later. If you own the proxy, check the slow server and increase the read timeout."

---

     code: 599,
     title: "Network Connect Timeout Error",
     vendor: "Some proxies",
     description: "A proxy could not connect to the server behind it in time. This is an informal code used by some proxies. The standard code for this is 504.",
     example: "A proxy tries to reach a server that is switched off, and the connection times out.",
     whatToDo: "Check that the server is running and that the proxy can reach it."
