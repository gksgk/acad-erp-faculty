import { useEffect, useState } from "react";
import LoginPage from "./auth/LoginPage.jsx";
import Header from "./Header.jsx";
import FacultyPage from "./faculty/FacultyPage.jsx";
import EditFacultyForm from "./faculty/EditFacultyForm.jsx";
import FacultyProfile from "./faculty/FacultyProfile.jsx";
import { getCurrentUser, signOutUser } from "./api/authApi.js";
import {
  getFacultyList,
  getMyProfile,
  getMyCourses,
  getDepartments,
  getCourses,
  updateFaculty,
  uploadFacultyPhoto,
} from "./api/facultyApi.js";

export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("login");
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [facultyList, setFacultyList] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        const user = await getCurrentUser();

        if (!active) return;

        if (user?.role !== "ADMIN" && user?.role !== "FACULTY") {
          throw new Error(
            "Your account has no recognised application role."
          );
        }

        setRole(user.role);
        setPage(user.role === "ADMIN" ? "faculty" : "profile");
      } catch (error) {
        if (!active) return;

        setRole(null);
        setPage("login");

        if (error.status !== 401) {
          setAuthError(error.message || "Could not load your session.");
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    loadSession();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    setFacultyList([]);
    setMyProfile(null);
    setDepartments([]);
    setCourses([]);
    setDataError("");
    setDataLoading(true);

    if (!role) {
      return () => {
        active = false;
      };
    }

    async function loadData() {
      try {
        if (role === "ADMIN") {
          const [faculty, departmentOptions, courseOptions] =
            await Promise.all([
              getFacultyList(),
              getDepartments(),
              getCourses(),
            ]);

          if (active) {
            setFacultyList(faculty);
            setDepartments(departmentOptions);
            setCourses(courseOptions);
          }
        } else {
          const [profile, assignedCourses] = await Promise.all([
            getMyProfile(),
            getMyCourses(),
          ]);

          if (active) {
            setMyProfile(profile);
            setCourses(assignedCourses);
          }
        }
      } catch (error) {
        if (!active) return;

        if (error.status === 401) {
          setRole(null);
          setSelectedFaculty(null);
          setPage("login");
        } else {
          setDataError(error.message || "Could not load faculty data.");
        }
      } finally {
        if (active) setDataLoading(false);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [role]);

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

  function canLeavePage() {
    if (!hasUnsavedChanges) return true;

    return window.confirm(
      "You have unsaved changes. Discard them and leave this page?"
    );
  }

  async function signOut() {
    if (!canLeavePage()) return;

    try {
      await signOutUser();
    } catch (error) {
      if (error.status !== 401) {
        window.alert(
          error.message || "Could not sign out. Please try again."
        );
        return;
      }
    }

    setHasUnsavedChanges(false);
    setRole(null);
    setSelectedFaculty(null);
    setPage("login");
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
    if (!selectedFaculty) {
      throw new Error("Please select a faculty member before saving.");
    }

    const id = selectedFaculty.id;
    let savedFaculty = await updateFaculty(id, updatedValues);

    function updateLocalState(member) {
      setFacultyList((previous) =>
        previous.map((item) =>
          item.id === member.id ? member : item
        )
      );

      setSelectedFaculty(member);
    }

    const hasNewPhoto =
      photoFile && photoFile !== selectedFaculty.photoFile;

    if (hasNewPhoto) {
      try {
        savedFaculty = await uploadFacultyPhoto(id, photoFile);
      } catch (error) {
        updateLocalState({
          ...savedFaculty,
          photoFile: selectedFaculty.photoFile ?? null,
        });

        throw new Error(
          `Faculty details were saved, but the photograph was not uploaded. ${
            error.message || "Please try again."
          }`
        );
      }
    }

    const updatedFaculty = {
      ...savedFaculty,
      photoFile: photoFile ?? selectedFaculty.photoFile ?? null,
    };

    updateLocalState(updatedFaculty);
    return updatedFaculty;
  }

  if (authLoading) {
    return (
      <main className="page-content">
        <p role="status">Loading your session…</p>
      </main>
    );
  }

  if (authError) {
    return (
      <main className="page-content">
        <p role="alert">{authError}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </main>
    );
  }

  if (!role) {
    return <LoginPage />;
  }

  return (
    <>
      <Header
        role={role}
        onNavigate={navigate}
        onSignOut={signOut}
      />

      {dataLoading && (
        <main className="page-content">
          <p role="status">Loading faculty data…</p>
        </main>
      )}

      {dataError && (
        <main className="page-content">
          <p role="alert">{dataError}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Retry
          </button>
        </main>
      )}

      {!dataLoading && !dataError && (
        <>
          {role === "ADMIN" && page === "faculty" && (
            <FacultyPage
              faculty={facultyList}
              onEdit={editFaculty}
            />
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
                departments={departments}
                courses={courses}
                onSave={saveFaculty}
                onDirtyChange={setHasUnsavedChanges}
                onCancel={() => navigate("faculty")}
              />
            </main>
          )}

          {role === "FACULTY" && page === "profile" && myProfile && (
            <FacultyProfile
              faculty={myProfile}
              courses={courses}
            />
          )}
        </>
      )}
    </>
  );
}