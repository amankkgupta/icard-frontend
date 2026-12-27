import { cookies } from "next/headers";
import { sessionCookie } from "../signin/session";

export async function paymentBackend(path: string, body?: object) {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) return new Response(null, { status: 401 });

  return fetch(new URL(path, process.env.BACKEND_BASE_URL), {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });
}
