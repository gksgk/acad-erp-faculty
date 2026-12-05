export default function FacultyList({
  faculty,
  onEdit,
  status = "ready",
  error = "",
}) {
  if (status === "loading") {
    return <p role="status">Loading faculty details…</p>;
  }

  if (status === "error") {
    return (
      <p className="error-message" role="alert">
        {error || "Could not load faculty details. Please try again."}
      </p>
    );
  }

  if (faculty.length === 0) {
    return <p role="status">No faculty members found.</p>;
  }

  return (
    <div className="faculty-table-wrapper">
      <table className="faculty-table">
        <caption className="visually-hidden">Faculty directory</caption>

        <thead>
          <tr>
            <th scope="col">Employee ID</th>
            <th scope="col">Faculty</th>
            <th scope="col">Department</th>
            <th scope="col">Action</th>
          </tr>
        </thead>

        <tbody>
          {faculty.map((member) => {
            const fullName = `${member.firstName} ${member.lastName}`;
            const initials =
              `${member.firstName.charAt(0)}${member.lastName.charAt(0)}`;

            return (
              <tr key={member.id}>
                <td>{member.employeeId}</td>

                <td>
                  <div className="faculty-identity">
                    <span className="faculty-avatar" aria-hidden="true">
                      {initials}
                    </span>

                    <div>
                      <strong>{fullName}</strong>
                      <span className="faculty-email">
                        {member.email}
                      </span>
                    </div>
                  </div>
                </td>

                <td>{member.departmentName}</td>

                <td>
                  <button
                    type="button"
                    className="edit-button"
                    aria-label={`Edit details for ${fullName}`}
                    onClick={() => onEdit(member)}
                  >
                    Edit details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}