const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");
const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

let csrfToken;
let csrfRequest;

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

async function fetchCsrfToken() {
  if (csrfToken) return csrfToken;
  if (!csrfRequest) {
    csrfRequest = fetch(`${API_URL}/auth/csrf`, {
      credentials: "include"
    })
      .then(async (response) => {
        const data = await parseResponse(response);

        if (data.csrfToken) {
          csrfToken = data.csrfToken;
        }
        if (!response.ok) throw new ApiError(data.error || "Could not initialize secure session", response.status, data.details);
        csrfToken = data.csrfToken;
        if (!csrfToken) throw new ApiError("CSRF token missing from server", response.status);
        return csrfToken;
      })
      .finally(() => {
        csrfRequest = undefined;
      });
  }
  return csrfRequest;
}

async function parseResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: text };
  }
}

async function send(path, options, refreshCsrf = false) {
  const method = (options.method || "GET").toUpperCase();
  const headers = new Headers(options.headers || {});
  let body = options.body;

  if (body && !(body instanceof FormData) && !(body instanceof Blob) && typeof body !== "string") {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(body);
  }

  if (UNSAFE_METHODS.has(method)) {
    if (refreshCsrf) csrfToken = undefined;
    headers.set("X-CSRF-Token", await fetchCsrfToken());
  }

  const response = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    ...options,
    method,
    headers,
    body,
    credentials: "include"
  });
  const data = await parseResponse(response);

  if (!response.ok) {
    if (response.status === 403 && UNSAFE_METHODS.has(method) && !refreshCsrf) {
      return send(path, options, true);
    }
    throw new ApiError(data.error || "Request failed", response.status, data.details);
  }
  return data;
}

export function apiRequest(path, options = {}) {
  return send(path, options);
}

export async function apiDownload(path, filename) {
  const response = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    credentials: "include"
  });
  if (!response.ok) {
    const data = await parseResponse(response);
    throw new ApiError(data.error || "Download failed", response.status, data.details);
  }
  const blob = await response.blob();
  const disposition = response.headers.get("Content-Disposition");
  const dispositionFilename = disposition?.match(/filename="?([^";]+)"?/i)?.[1];
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = dispositionFilename || filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
