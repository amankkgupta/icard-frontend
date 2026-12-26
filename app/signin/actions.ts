"use server";

import { cookies } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { profileCookie, sessionCookie, sessionCookieOptions } from "./session";

export async function signIn(_previousError: string | null, formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return "Enter your email and password.";
  }

  const serviceError = "Sign-in is temporarily unavailable. Try again in a moment.";
  const backendBaseUrl = process.env.BACKEND_BASE_URL;
  if (!backendBaseUrl) return serviceError;

  try {
    const endpoint = new URL("/api/v1/auth/signin", backendBaseUrl);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    const data = await response.json();

    if (!response.ok) {
      const message = data?.error?.message;
      return response.status < 500 && typeof message === "string" && message
        ? message
        : serviceError;
    }

    if (typeof data?.token !== "string" || !data.token) {
      return serviceError;
    }

    const cookieStore = await cookies();
    cookieStore.set(sessionCookie, data.token, sessionCookieOptions);
    cookieStore.set(
      profileCookie,
      JSON.stringify({
        email: typeof data?.user?.email === "string" ? data.user.email : email.trim(),
        name: typeof data?.user?.name === "string" ? data.user.name : null,
      }),
      sessionCookieOptions,
    );
  } catch {
    return serviceError;
  }

  redirect("/", RedirectType.replace);
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookie);
  cookieStore.delete(profileCookie);
  redirect("/", RedirectType.replace);
}
