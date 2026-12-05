import { useState } from "react";
import {
  SAMPLE_DEPARTMENTS,
  SAMPLE_COURSES,
} from "./sampleOptions.js";

import PhotoUpload from "./PhotoUpload.jsx";

export default function EditFacultyForm({ faculty, onCancel }) {

  const [photoFile, setPhotoFile] = useState(null);


  const [values, setValues] = useState({
    employeeId: faculty.employeeId,
    firstName: faculty.firstName,
    lastName: faculty.lastName,
    email: faculty.email,
    title: faculty.title,
    departmentId: faculty.departmentId,
    courseIds: [...faculty.courseIds],
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: name === "departmentId" ? Number(value) : value,
    }));
  }

  function addCourse(event) {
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
    setValues((previous) => ({
      ...previous,
      courseIds: previous.courseIds.filter((id) => id !== courseId),
    }));
  }

  const availableCourses = SAMPLE_COURSES.filter(
    (course) => !values.courseIds.includes(course.id)
  );

  return (
    <form
      className="faculty-edit-form"
      onSubmit={(event) => event.preventDefault()}
    >

        <PhotoUpload
        firstName={values.firstName}
        lastName={values.lastName}
        photographPath={faculty.photographPath}
        onPhotoChange={setPhotoFile}/>    

        {photoFile && (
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
            {SAMPLE_DEPARTMENTS.map((department) => (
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
              {course.code} — {course.name}
            </option>
          ))}
        </select>

        <div className="selected-courses">
          {values.courseIds.map((courseId) => {
            const course = SAMPLE_COURSES.find(
              (item) => item.id === courseId
            );

            if (!course) return null;

            return (
              <span className="course-chip" key={course.id}>
                {course.code} {course.name}

                <button
                  type="button"
                  aria-label={`Remove ${course.code} ${course.name}`}
                  onClick={() => removeCourse(course.id)}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>

        {values.courseIds.length === 0 && (
          <p>No courses assigned.</p>
        )}
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" disabled>
          Save changes
        </button>
      </div>
    </form>
  );
}