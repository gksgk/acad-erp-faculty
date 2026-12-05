export default function Header({ role, onNavigate, onSignOut }) {
  const isAdmin = role === "ADMIN";
  const page = isAdmin ? "faculty" : "profile";
  const label = isAdmin ? "Faculty" : "My profile";

  return (
    <header className="app-header">
      <span className="app-brand">Academic ERP</span>

      <nav aria-label="Main navigation">
        <button
          type="button"
          className="nav-link active"
          onClick={() => onNavigate(page)}
        >
          {label}
        </button>
      </nav>

      <div className="header-account">
        <span>{isAdmin ? "Admin" : "Faculty"}</span>

        <button
          type="button"
          className="signout-button"
          onClick={onSignOut}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}