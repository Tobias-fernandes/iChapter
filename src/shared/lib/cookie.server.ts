// import { cookies } from "next/headers";

// export const getServerCookie = (name: string) => {
//   return cookies().get(name)?.value ?? null;
// };

// export const setServerCookie = (
//   name: string,
//   value: string,
//   options?: {
//     maxAge?: number;
//     httpOnly?: boolean;
//     secure?: boolean;
//     sameSite?: "lax" | "strict" | "none";
//   }
// ) => {
//   cookies().set(name, value, {
//     httpOnly: options?.httpOnly ?? true,
//     secure: options?.secure ?? true,
//     sameSite: options?.sameSite ?? "lax",
//     maxAge: options?.maxAge ?? 60 * 60 * 24 * 7,
//     path: "/",
//   });
// };
