import * as SecureStore from "expo-secure-store";
import { createAuthClient } from "better-auth/client";

const TOKEN_KEY = "better_auth_token";

export const authClient = createAuthClient({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8081",
  fetchOptions: {
    // Store the session token returned by the bearer plugin after sign-in/sign-up
    onSuccess: async (context) => {
      const token = context.response.headers.get("set-auth-token");
      if (token) {
        await SecureStore.setItemAsync(TOKEN_KEY, token);
      }
    },
    // Attach the stored token as a Bearer header on every request
    onRequest: async (context) => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      if (token) {
        context.headers.set("Authorization", `Bearer ${token}`);
      }
    },
  },
});

export async function clearAuthToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}
