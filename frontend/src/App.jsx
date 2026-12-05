import { useState } from "react";
import LoginPage from "./auth/LoginPage.jsx";
import Header from "./Header.jsx";
import FacultyPage from "./faculty/FacultyPage.jsx";
import EditFacultyForm from "./faculty/EditFacultyForm.jsx";

export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("login");
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  function openPreview(selectedRole) {
    setRole(selectedRole);
    setSelectedFaculty(null);
    setPage(selectedRole === "ADMIN" ? "faculty" : "profile");
  }

  function signOut() {
    setRole(null);
    setSelectedFaculty(null);
    setPage("login");
  }

  function navigate(nextPage) {
    setSelectedFaculty(null);
    setPage(nextPage);
  }

  function editFaculty(member) {
    setSelectedFaculty(member);
    setPage("edit");
  }

  return (
    <>
      {import.meta.env.DEV && (
        <div className="preview-toolbar">
          <span>Development preview — not authentication</span>

          <button type="button" onClick={() => openPreview("ADMIN")}>
            Preview Admin
          </button>

          <button type="button" onClick={() => openPreview("FACULTY")}>
            Preview Faculty
          </button>

          <button type="button" onClick={signOut}>
            Show login
          </button>
        </div>
      )}

      {!role ? (
        <LoginPage />
      ) : (
        <>
          <Header
            role={role}
            onNavigate={navigate}
            onSignOut={signOut}
          />

          {role === "ADMIN" && page === "faculty" && (
            <FacultyPage onEdit={editFaculty} />
          )}

          {role === "ADMIN" && page === "edit" && selectedFaculty && (
            <main className="page-content">
              <button
                type="button"
                className="back-button"
                onClick={() => navigate("faculty")}
              >
                ← Back to faculty
              </button>

              <h1>Edit faculty details</h1>

              <p>
                Selected: {selectedFaculty.firstName}{" "}
                {selectedFaculty.lastName} ({selectedFaculty.employeeId})
              </p>

              <EditFacultyForm
              key={selectedFaculty.id}
              faculty={selectedFaculty}
              onCancel={() => navigate("faculty")}/>
            </main>
          )}

          {role === "FACULTY" && page === "profile" && (
            <main className="page-content">
              <h1>My profile</h1>
              <p>This screen will be added in Stage 7.</p>
            </main>
          )}
        </>
      )}
    </>
  );
}