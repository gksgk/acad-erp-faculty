import AcademicBuilding from "./AcademicBuilding.jsx";

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <div className="login-brand">
          <p className="brand-name">Academic ERP</p>
          <AcademicBuilding/>
          <h1>Faculty Management</h1>
          <span className="brand-divider" aria-hidden="true" />
        </div>

        <div className="login-content">
          <h2 id="login-heading">Welcome back</h2>
          <p>Sign in to Academic ERP.</p>

          <button
            className="google-login-button"
            type="button"
            disabled
            aria-describedby="login-note"
          >
            Continue with Google
          </button>

          <p id="login-note" className="login-note">
            Google sign-in will be available once the backend is connected.
          </p>
        </div>
      </section>
    </main>
  );
}