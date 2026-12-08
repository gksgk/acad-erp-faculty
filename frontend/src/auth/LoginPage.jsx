import AcademicBuilding from "./AcademicBuilding.jsx";
import { signInWithGoogle } from "../api/authApi.js";

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <div className="login-brand">
          <p className="brand-name">Academic ERP</p>
          <AcademicBuilding />
          <h1>Faculty Management</h1>
          <span className="brand-divider" aria-hidden="true" />
        </div>

        <div className="login-content">
          <h2 id="login-heading">Welcome back</h2>
          <p>Sign in to Academic ERP.</p>

          <button
            className="google-login-button"
            type="button"
            onClick={signInWithGoogle}
            aria-describedby="login-note"
          >
            Continue with Google
          </button>

          <p id="login-note" className="login-note">
            Use your authorised Google account to sign in.
          </p>
        </div>
      </section>
    </main>
  );
}