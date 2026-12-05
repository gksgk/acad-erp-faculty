import { useState } from "react";
import LoginPage from "./auth/LoginPage.jsx";
import Header from "./Header.jsx";

export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("login");

  function openPreview(selectedRole) {
    setRole(selectedRole);
    setPage(selectedRole === "ADMIN" ? "faculty" : "profile");
  }

  function signOut() {
    setRole(null);
    setPage("login");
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
            onNavigate={setPage}
            onSignOut={signOut}
          />

          <main className="page-content">
            <h1>
              {page === "faculty" ? "Faculty directory" : "My profile"}
            </h1>
            <p>This screen will be added in a later stage.</p>
          </main>
        </>
      )}
    </>
  );
}