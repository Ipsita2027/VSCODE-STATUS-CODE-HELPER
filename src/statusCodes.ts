export type StatusCode={
    code: number,
    label: string,
    usage: string
};

export const STATUS_GROUPS = {
  "1xx Informational": [
    { code: 100, label: "Continue", usage: "Initial part of request received; client should proceed with the rest" },
    { code: 101, label: "Switching Protocols", usage: "Server is switching protocols as requested (e.g., to WebSockets)" },
    { code: 102, label: "Processing", usage: "Server has received the full request but is still processing (WebDAV)" },
    { code: 103, label: "Early Hints", usage: "Allows the browser to preload resources while the server prepares a response" }
   ],

  "2xx Success": [
    { code: 200, label: "OK", usage: "Standard response for successful HTTP requests" },
    { code: 201, label: "Created", usage: "Request fulfilled and resulted in a new resource being created" },
    { code: 202, label: "Accepted", usage: "Request accepted for processing, but not yet completed" },
    { code: 203, label: "Non-Authoritative Information", usage: "Returned info is from a local or third-party copy" },
    { code: 204, label: "No Content", usage: "Request successful, but there is no content to send back" },
    { code: 205, label: "Reset Content", usage: "Tell the client to reset the document view (e.g., clear a form)" },
    { code: 206, label: "Partial Content", usage: "Used for range headers (e.g., downloading a piece of a large file)" },
    { code: 207, label: "Multi-Status", usage: "Provides status for multiple operations (WebDAV)" },
    { code: 208, label: "Already Reported", usage: "Used inside a 207 response to avoid repeating members" },
    { code: 226, label: "IM Used", usage: "Server has fulfilled a GET request for the resource, using a delta" }
  ],

  "3xx Redirection": [
    { code: 300, label: "Multiple Choices", usage: "Request has more than one possible response (e.g., format options)" },
    { code: 301, label: "Moved Permanently", usage: "The resource is now at a new URL; update bookmarks" },
    { code: 302, label: "Found", usage: "Temporary redirect; use the original URL for future requests" },
    { code: 303, label: "See Other", usage: "Redirects to a different resource via a GET request" },
    { code: 304, label: "Not Modified", usage: "Resource hasn't changed; use the cached version" },
    { code: 305, label: "Use Proxy", usage: "Deprecated; requested resource must be accessed via proxy" },
    { code: 307, label: "Temporary Redirect", usage: "Temporary redirect; client must NOT change HTTP method" },
    { code: 308, label: "Permanent Redirect", usage: "Permanent redirect; client must NOT change HTTP method" }
  ],
  
  "4xx Client Error": [
    { code: 402, label: "Payment Required", usage: "Reserved for future use (or digital payment systems)" },
    { code: 405, label: "Method Not Allowed", usage: "The HTTP method is not supported for this resource" },
    { code: 406, label: "Not Acceptable", usage: "Content doesn't match 'Accept' headers" },
    { code: 407, label: "Proxy Authentication Required", usage: "Authentication needed via a proxy" },
    { code: 408, label: "Request Timeout", usage: "The server timed out waiting for the request" },
    { code: 409, label: "Conflict", usage: "Request conflicts with current server state" },
    { code: 410, label: "Gone", usage: "Resource is permanently deleted" },
    { code: 411, label: "Length Required", usage: "Content-Length header is missing" },
    { code: 412, label: "Precondition Failed", usage: "Headers do not meet server preconditions" },
    { code: 413, label: "Payload Too Large", usage: "Request body exceeds server limits" },
    { code: 414, label: "URI Too Long", usage: "The URL is too long for the server to process" },
    { code: 415, label: "Unsupported Media Type", usage: "Unsupported format (e.g., sent XML instead of JSON)" },
    { code: 416, label: "Range Not Satisfiable", usage: "Requested part of a file is out of bounds" },
    { code: 417, label: "Expectation Failed", usage: "Expect header requirement cannot be met" },
    { code: 418, label: "I'm a teapot", usage: "April Fools' joke RFC; server refuses to brew coffee" },
    { code: 421, label: "Misdirected Request", usage: "Request sent to a server not configured to produce a response" },
    { code: 422, label: "Unprocessable Entity", usage: "Semantic errors in the request (validation errors)" },
    { code: 423, label: "Locked", usage: "The resource is currently locked" },
    { code: 424, label: "Failed Dependency", usage: "Request failed due to failure of a previous request" },
    { code: 425, label: "Too Early", usage: "Server unwilling to risk processing a replayed request" },
    { code: 426, label: "Upgrade Required", usage: "Client must switch to a different protocol (e.g., TLS)" },
    { code: 428, label: "Precondition Required", usage: "The origin server requires the request to be conditional" },
    { code: 429, label: "Too Many Requests", usage: "Rate limiting; user has sent too many requests" },
    { code: 431, label: "Request Header Fields Too Large", usage: "Individual or total headers are too large" },
    { code: 451, label: "Unavailable For Legal Reasons", usage: "Resource blocked due to legal demands/censorship" },
    { code: 400, label: "Bad Request", usage: "Invalid client input" },
    { code: 401, label: "Unauthorized", usage: "Missing or invalid auth" },
    { code: 403, label: "Forbidden", usage: "Authenticated but not allowed" },
    { code: 404, label: "Not Found", usage: "Resource does not exist" }
  ],
  "5xx Server Error": [
    { code: 500, label: "Internal Server Error", usage: "Generic server error; something went wrong on the backend" },
    { code: 501, label: "Not Implemented", usage: "Server does not support the functionality required" },
    { code: 502, label: "Bad Gateway", usage: "Invalid response from an upstream server (proxy/gateway)" },
    { code: 503, label: "Service Unavailable", usage: "Server is overloaded or down for maintenance" },
    { code: 504, label: "Gateway Timeout", usage: "Upstream server failed to send a request in time" },
    { code: 505, label: "HTTP Version Not Supported", usage: "The server does not support the HTTP protocol version" },
    { code: 506, label: "Variant Also Negotiates", usage: "Internal configuration error in content negotiation" },
    { code: 507, label: "Insufficient Storage", usage: "Server cannot store the representation needed for the request" },
    { code: 508, label: "Loop Detected", usage: "Server detected an infinite loop while processing" },
    { code: 510, label: "Not Extended", usage: "Further extensions to the request are required for the server" },
    { code: 511, label: "Network Authentication Required", usage: "Client needs to authenticate to gain network access" }
  ]
};