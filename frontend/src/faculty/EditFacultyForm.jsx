import { useEffect, useState } from "react";
import PhotoUpload from "./PhotoUpload.jsx";
import { validateFaculty } from "./validateFaculty.js";

export default function EditFacultyForm({
  faculty,
  facultyList,
  departments,
  courses,
  onSave,
  onCancel,
  onDirtyChange,
}) {
  const [photoFile, setPhotoFile] = useState(faculty.photoFile ?? null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [values, setValues] = useState({
    employeeId: faculty.employeeId,
    firstName: faculty.firstName,
    lastName: faculty.lastName,
    email: faculty.email,
    title: faculty.title,
    departmentId: faculty.departmentId,
    courseIds: [...faculty.courseIds],
  });

  function clearSaveFeedback() {
    setSuccessMessage("");
    setSaveError("");
  }

  function handleChange(event) {
    clearSaveFeedback();

    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: name === "departmentId" ? Number(value) : value,
    }));
  }

  function addCourse(event) {
    clearSaveFeedback();

    const courseId = Number(event.target.value);
    if (!courseId) return;

    setValues((previous) => ({
      ...previous,
      courseIds: previous.courseIds.includes(courseId)
        ? previous.courseIds
        : [...previous.courseIds, courseId],
    }));
  }

  function removeCourse(courseId) {
    clearSaveFeedback();

    setValues((previous) => ({
      ...previous,
      courseIds: previous.courseIds.filter((id) => id !== courseId),
    }));
  }

  const availableCourses = courses.filter(
    (course) => !values.courseIds.includes(course.id)
  );

  const hasUnsavedChanges =
    values.employeeId !== faculty.employeeId ||
    values.firstName !== faculty.firstName ||
    values.lastName !== faculty.lastName ||
    values.email !== faculty.email ||
    values.title !== faculty.title ||
    values.departmentId !== faculty.departmentId ||
    values.courseIds.length !== faculty.courseIds.length ||
    values.courseIds.some((id) => !faculty.courseIds.includes(id)) ||
    photoFile !== (faculty.photoFile ?? null);

  useEffect(() => {
    onDirtyChange?.(hasUnsavedChanges);
  }, [hasUnsavedChanges, onDirtyChange]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setSaveError("");
    setSuccessMessage("");

    const validationErrors = validateFaculty(
      values,
      facultyList,
      faculty.id,
      departments,
      courses
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);

    try {
      const savedFaculty = await onSave(values, photoFile);

      setValues({
        employeeId: savedFaculty.employeeId,
        firstName: savedFaculty.firstName,
        lastName: savedFaculty.lastName,
        email: savedFaculty.email,
        title: savedFaculty.title,
        departmentId: savedFaculty.departmentId,
        courseIds: [...savedFaculty.courseIds],
      });

      setPhotoFile(savedFaculty.photoFile ?? null);
      setSuccessMessage("Faculty details saved successfully.");
    } catch (error) {
      setErrors(error.fieldErrors || {});
      setSaveError(
        error instanceof Error
          ? error.message
          : "Could not save the changes. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className="faculty-edit-form"
      onSubmit={handleSubmit}
      noValidate
    >
      {Object.keys(errors).length > 0 && (
        <div className="validation-summary" role="alert">
          <p>Please correct the following:</p>

          <ul>
            {Object.entries(errors).map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <PhotoUpload
        firstName={values.firstName}
        lastName={values.lastName}
        photographPath={
          faculty.photographPath
            ? `/api/admin/faculty/${faculty.id}/photo`
            : null
        }
        initialFile={faculty.photoFile ?? null}
        onPhotoChange={(file) => {
          setPhotoFile(file);
          clearSaveFeedback();
        }}
      />

      {photoFile && photoFile !== faculty.photoFile && (
        <p className="photo-selection-note" role="status">
          Selected: {photoFile.name}. This photograph has not been saved yet.
        </p>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            name="firstName"
            value={values.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            name="lastName"
            value={values.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="employeeId">Employee ID</label>
          <input
            id="employeeId"
            name="employeeId"
            value={values.employeeId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="departmentId">Department</label>
          <select
            id="departmentId"
            name="departmentId"
            value={values.departmentId}
            onChange={handleChange}
            required
          >
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field course-selection">
        <label htmlFor="course-select">Assigned courses</label>

        <select
          id="course-select"
          value=""
          onChange={addCourse}
          disabled={availableCourses.length === 0}
        >
          <option value="">
            {availableCourses.length === 0
              ? "All courses selected"
              : "Select a course"}
          </option>

          {availableCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.courseCode} — {course.name}
            </option>
          ))}
        </select>

        <div className="selected-courses">
          {values.courseIds.map((courseId) => {
            const course = courses.find((item) => item.id === courseId);

            if (!course) return null;

            return (
              <span className="course-chip" key={course.id}>
                {course.courseCode} {course.name}

                <button
                  type="button"
                  aria-label={`Remove ${course.courseCode} ${course.name}`}
                  onClick={() => removeCourse(course.id)}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>

        {values.courseIds.length === 0 && <p>No courses assigned.</p>}
      </div>

      {saveError && (
        <p className="error-message" role="alert">
          {saveError}
        </p>
      )}

      {successMessage && (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      )}

      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </button>

        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}