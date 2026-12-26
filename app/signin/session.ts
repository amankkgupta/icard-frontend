export const sessionCookie = "icard_session";
export const profileCookie = "icard_profile";

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60,
} as const;
