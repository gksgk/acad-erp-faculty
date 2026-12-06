import { useEffect, useState } from "react";
import LoginPage from "./auth/LoginPage.jsx";
import Header from "./Header.jsx";
import FacultyPage from "./faculty/FacultyPage.jsx";
import EditFacultyForm from "./faculty/EditFacultyForm.jsx";
import { SAMPLE_FACULTY } from "./faculty/sampleFaculty.js";
import { SAMPLE_DEPARTMENTS } from "./faculty/sampleOptions.js";
import FacultyProfile from "./faculty/FacultyProfile.jsx";

export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("login");
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [facultyList, setFacultyList] = useState(SAMPLE_FACULTY);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (!hasUnsavedChanges) return;

    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  function openPreview(selectedRole) {
    if (!canLeavePage()) return;

    setHasUnsavedChanges(false);
    setRole(selectedRole);
    setSelectedFaculty(null);
    setPage(selectedRole === "ADMIN" ? "faculty" : "profile");
  }

  function signOut() {
    if (!canLeavePage()) return;

    setHasUnsavedChanges(false);
    setRole(null);
    setSelectedFaculty(null);
    setPage("login");
  }

  function canLeavePage() {
    if (!hasUnsavedChanges) return true;

    return window.confirm(
      "You have unsaved changes. Discard them and leave this page?"
    );
  }

  function navigate(nextPage) {
    if (!canLeavePage()) return;

    setHasUnsavedChanges(false);
    setSelectedFaculty(null);
    setPage(nextPage);
  }

  function editFaculty(member) {
    setSelectedFaculty(member);
    setPage("edit");
  }

  async function saveFaculty(updatedValues, photoFile) {
  const department = SAMPLE_DEPARTMENTS.find(
    (item) => item.id === updatedValues.departmentId
  );

  if (!department) {
    throw new Error("The selected department could not be found.");
  }

  if (!selectedFaculty) {
    throw new Error("Please select a faculty member before saving.");
  }

  const updatedFaculty = {
    ...selectedFaculty,
    employeeId: updatedValues.employeeId.trim(),
    firstName: updatedValues.firstName.trim(),
    lastName: updatedValues.lastName.trim(),
    email: updatedValues.email.trim(),
    title: updatedValues.title.trim(),
    departmentId: department.id,
    departmentName: department.name,
    courseIds: [...updatedValues.courseIds],
    photoFile: photoFile ?? selectedFaculty.photoFile ?? null,
  };

  setFacultyList((previous) =>
    previous.map((member) =>
      member.id === updatedFaculty.id ? updatedFaculty : member
    )
  );

  setSelectedFaculty(updatedFaculty);

  return updatedFaculty;
}

const previewFaculty = facultyList.find((member) => member.id === 1);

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
            <FacultyPage faculty={facultyList} onEdit={editFaculty} />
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
              facultyList={facultyList}
              onSave={saveFaculty}
              onDirtyChange={setHasUnsavedChanges}
              onCancel={() => navigate("faculty")}/>
            </main>
          )}

          {role === "FACULTY" && page === "profile" && (
             <FacultyProfile faculty={previewFaculty} />
          )}
        </>
      )}
    </>
  );
}