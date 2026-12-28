export const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? "/api/v1";

export const backendBaseUrl =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8000";

export async function postAuth(
  endpoint: string,
  payload: Record<string, string | boolean>,
): Promise<Response> {
  const csrfResponse = await fetch("/sanctum/csrf-cookie", {
    credentials: "same-origin",
  });

  if (!csrfResponse.ok) {
    throw new Error("Impossible d'initialiser la protection CSRF.");
  }

  const xsrfCookie = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("XSRF-TOKEN="));
  const xsrfToken = xsrfCookie
    ? decodeURIComponent(xsrfCookie.slice("XSRF-TOKEN=".length))
    : null;

  if (!xsrfToken) {
    throw new Error("Le cookie de sécurité CSRF est indisponible.");
  }

  return fetch(`${apiBaseUrl}/auth/${endpoint}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-XSRF-TOKEN": xsrfToken,
    },
    body: JSON.stringify(payload),
  });
}
