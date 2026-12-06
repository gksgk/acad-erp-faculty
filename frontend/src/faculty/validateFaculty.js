import {
  SAMPLE_DEPARTMENTS,
  SAMPLE_COURSES,
} from "./sampleOptions.js";

export function validateFaculty(values, facultyList, currentFacultyId) {
  const errors = {};

  const requiredFields = {
    firstName: "First name",
    lastName: "Last name",
    employeeId: "Employee ID",
    email: "Email",
    title: "Title",
  };

  for (const [field, label] of Object.entries(requiredFields)) {
    if (!values[field].trim()) {
      errors[field] = `${label} is required.`;
    }
  }

  const email = values.email.trim();
  const employeeId = values.employeeId.trim();

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const otherFaculty = facultyList.filter(
    (member) => member.id !== currentFacultyId
  );

  if (
    employeeId &&
    otherFaculty.some(
      (member) =>
        member.employeeId.trim().toLowerCase() ===
        employeeId.toLowerCase()
    )
  ) {
    errors.employeeId = "This employee ID already exists.";
  }

  if (
    email &&
    otherFaculty.some(
      (member) =>
        member.email.trim().toLowerCase() === email.toLowerCase()
    )
  ) {
    errors.email = "This email is already used by another faculty member.";
  }

  if (
    !SAMPLE_DEPARTMENTS.some(
      (department) => department.id === values.departmentId
    )
  ) {
    errors.departmentId = "Select a valid department.";
  }

  if (
    values.courseIds.some(
      (id) => !SAMPLE_COURSES.some((course) => course.id === id)
    )
  ) {
    errors.courseIds = "One or more selected courses are invalid.";
  }

  return errors;
}