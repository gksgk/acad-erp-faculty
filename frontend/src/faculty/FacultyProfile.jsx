import { useState } from "react";

export default function FacultyProfile({ faculty, courses = [] }) {
  const [failedPhoto, setFailedPhoto] = useState(null);

  if (!faculty) {
    return (
      <main className="page-content">
        <h1>My profile</h1>
        <p role="status">Your faculty profile could not be found.</p>
      </main>
    );
  }

  const fullName = `${faculty.firstName} ${faculty.lastName}`;
  const initials =
    `${faculty.firstName.charAt(0)}${faculty.lastName.charAt(0)}`;

  const photoSource = faculty.photographPath
    ? `/api/faculty/me/photo?v=${encodeURIComponent(
        faculty.photographPath
      )}`
    : null;

  return (
    <main className="page-content">
      <div className="profile-heading">
        <h1>My profile</h1>
        <span className="readonly-badge">Read only</span>
      </div>

      <section className="profile-card" aria-labelledby="profile-name">
        <div className="profile-identity">
          {photoSource && failedPhoto !== photoSource ? (
            <img
              className="photo-preview"
              src={photoSource}
              alt={fullName}
              onError={() => setFailedPhoto(photoSource)}
            />
          ) : (
            <span className="photo-placeholder" aria-hidden="true">
              {initials}
            </span>
          )}

          <div>
            <h2 id="profile-name">{fullName}</h2>
            <p>{faculty.title}</p>
          </div>
        </div>

        <dl className="profile-details">
          <div>
            <dt>Employee ID</dt>
            <dd>{faculty.employeeId}</dd>
          </div>

          <div>
            <dt>First name</dt>
            <dd>{faculty.firstName}</dd>
          </div>

          <div>
            <dt>Last name</dt>
            <dd>{faculty.lastName}</dd>
          </div>

          <div>
            <dt>Email</dt>
            <dd>{faculty.email}</dd>
          </div>

          <div>
            <dt>Department</dt>
            <dd>{faculty.departmentName}</dd>
          </div>
        </dl>
      </section>

      <section
        className="profile-card"
        aria-labelledby="profile-courses-heading"
      >
        <h2 id="profile-courses-heading">Assigned courses</h2>

        {courses.length === 0 ? (
          <p>No courses assigned.</p>
        ) : (
          <ul className="profile-course-list">
            {courses.map((course) => (
              <li key={course.id}>
                <span className="profile-course-code">
                  {course.courseCode}
                </span>
                <span>{course.name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}