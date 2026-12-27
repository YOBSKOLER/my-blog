export const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1"
).replace(/\/$/, "");

export const backendBaseUrl = apiBaseUrl.replace(/\/api(?:\/v\d+)?$/, "");
