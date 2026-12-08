export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function apiRequest(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    credentials: "same-origin",
  });

  const contentType = response.headers.get("content-type") || "";

  const data = response.status === 204
    ? null
    : contentType.includes("application/json")
      ? await response.json()
      : null;

  if (!response.ok) {
    const fallback = response.status === 401
      ? "Please sign in to continue."
      : response.status === 403
        ? "You do not have permission to perform this action."
        : "The request could not be completed.";

    throw new ApiError(
      data?.message || fallback,
      response.status,
      data?.fieldErrors || {}
    );
  }

  return data;
}