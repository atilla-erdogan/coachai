import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins/bearer";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL!);

export const auth = betterAuth({
  database: {
    db: sql,
    type: "postgresql",
  },
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
  },
  plugins: [bearer()],
});
