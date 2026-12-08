import { apiRequest } from "./apiClient.js";

export function getCurrentUser() {
  return apiRequest("/api/auth/me");
}

export function getCsrfToken() {
  return apiRequest("/api/auth/csrf");
}

export function signInWithGoogle() {
  window.location.assign(
    "http://localhost:8080/oauth2/authorization/google"
  );
}

export async function signOutUser() {
  const csrf = await getCsrfToken();

  return apiRequest("/api/auth/logout", {
    method: "POST",
    headers: {
      [csrf.headerName]: csrf.token,
    },
  });
}