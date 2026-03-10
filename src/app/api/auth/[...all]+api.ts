import { auth } from "@/lib/auth";

// Catch-all handler for all better-auth endpoints:
// /api/auth/sign-in/email, /api/auth/sign-up/email, /api/auth/sign-out, etc.
export const GET = (request: Request) => auth.handler(request);
export const POST = (request: Request) => auth.handler(request);
