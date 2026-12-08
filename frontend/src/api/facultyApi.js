import { apiRequest } from "./apiClient.js";
import { getCsrfToken } from "./authApi.js";


export function getFacultyList() {
  return apiRequest("/api/admin/faculty");
}

export function getFacultyById(id) {
  return apiRequest(`/api/admin/faculty/${id}`);
}

export function getDepartments() {
  return apiRequest("/api/admin/departments");
}

export function getCourses() {
  return apiRequest("/api/admin/courses");
}

export function getMyProfile() {
  return apiRequest("/api/faculty/me");
}

export async function updateFaculty(id, values) {
  const csrf = await getCsrfToken();

  return apiRequest(`/api/admin/faculty/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      [csrf.headerName]: csrf.token,
    },
    body: JSON.stringify({
      employeeId: values.employeeId.trim(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      title: values.title.trim(),
      departmentId: values.departmentId,
      courseIds: values.courseIds,
    }),
  });
}

export async function uploadFacultyPhoto(id, file) {
  const csrf = await getCsrfToken();
  const form = new FormData();
  form.append("file", file);

  return apiRequest(`/api/admin/faculty/${id}/photo`, {
    method: "PUT",
    headers: {
      [csrf.headerName]: csrf.token,
    },
    body: form,
  });
}

export function getMyCourses() {
  return apiRequest("/api/faculty/me/courses");
}
