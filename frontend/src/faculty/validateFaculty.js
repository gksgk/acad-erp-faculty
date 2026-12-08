export function validateFaculty(
  values,
  facultyList,
  currentFacultyId,
  departments,
  courses
) {
  const errors = {};

  const fields = {
    firstName: { label: "First name", max: 100 },
    lastName: { label: "Last name", max: 100 },
    employeeId: { label: "Employee ID", max: 30 },
    email: { label: "Email", max: 254 },
    title: { label: "Title", max: 100 },
  };

  for (const [field, { label, max }] of Object.entries(fields)) {
    const value = values[field].trim();

    if (!value) {
      errors[field] = `${label} is required.`;
    } else if (value.length > max) {
      errors[field] = `${label} cannot exceed ${max} characters.`;
    }
  }

  const email = values.email.trim();
  const employeeId = values.employeeId.trim();

  if (
    !errors.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Enter a valid email address.";
  }

  const otherFaculty = facultyList.filter(
    (member) => member.id !== currentFacultyId
  );

  if (
    !errors.employeeId &&
    otherFaculty.some(
      (member) =>
        member.employeeId.trim().toLowerCase() ===
        employeeId.toLowerCase()
    )
  ) {
    errors.employeeId = "This employee ID already exists.";
  }

  if (
    !errors.email &&
    otherFaculty.some(
      (member) =>
        member.email.trim().toLowerCase() === email.toLowerCase()
    )
  ) {
    errors.email = "This email is already used by another faculty member.";
  }

  if (
    !departments.some(
      (department) => department.id === values.departmentId
    )
  ) {
    errors.departmentId = "Select a valid department.";
  }

  if (
    values.courseIds.some(
      (id) => !courses.some((course) => course.id === id)
    )
  ) {
    errors.courseIds = "One or more selected courses are invalid.";
  } else if (
    new Set(values.courseIds).size !== values.courseIds.length
  ) {
    errors.courseIds = "The same course cannot be assigned more than once.";
  }

  return errors;
}