import { API_URL } from "@/config/env";
import { GENERIC_ERROR, MISSING_API_URL, NO_CONNECTION } from "@/content/auth";
import { auth } from "@/lib/firebase";
import { ServerError } from "@/utils/errors";

/** Sends a JSON POST request to the backend API and throws a user-safe ServerError on failure. */
export async function apiPost<T = void>(path: string, body: unknown, token?: string): Promise<T> {
  // Without this guard, an empty API_URL would send requests to the static site's own origin.
  if (!API_URL) throw new ServerError(MISSING_API_URL);

  let response: Response;
  try {
    response = await fetch(`${API_URL}/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ServerError(NO_CONNECTION);
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    throw new ServerError(payload?.error ?? GENERIC_ERROR);
  }

  return response.json().catch(() => null) as Promise<T>;
}

/** Returns the current Firebase Auth ID token, throwing a ServerError when unauthenticated. */
export async function getAuthIdToken(): Promise<string> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) throw new ServerError(GENERIC_ERROR);
  return token;
}

/** Sends an authenticated JSON POST request using the current user's Firebase ID token. */
export async function authenticatedPost<T = void>(path: string, body: unknown = {}): Promise<T> {
  return apiPost<T>(path, body, await getAuthIdToken());
}
