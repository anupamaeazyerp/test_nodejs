import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [registrationRole, setRegistrationRole] = useState("student");
  const [registrationError, setRegistrationError] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState("");
  const [registrationSubmitting, setRegistrationSubmitting] = useState(false);

  async function registerUser(event) {
    event.preventDefault();
    setRegistrationError("");
    setRegistrationSuccess("");
    setRegistrationSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
          role: registrationRole
        })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `Registration failed (${response.status})`);
      }

      setRegistrationSuccess(`Account created for ${result.user.name} (${result.user.role}).`);
      form.reset();
    } catch (requestError) {
      setRegistrationError(requestError.message || "Could not create the account.");
    } finally {
      setRegistrationSubmitting(false);
    }
  }

  useEffect(() => {
    let active = true;

    fetch("/api/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }
        return response.json();
      })
      .then((data) => {
        if (active) setCourses(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Campusly home">
          <span className="brand-mark">C</span>
          <span>campusly</span>
        </a>

        <p className="nav-label">LEARNING</p>
        <nav className="navigation" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><span>⌂</span> Overview</a>
          <a className="nav-item" href="#courses"><span>▤</span> My courses</a>
          <a className="nav-item" href="#calendar"><span>▦</span> Calendar</a>
          <a className="nav-item" href="#messages"><span>✉</span> Messages</a>
          <button
            className="nav-item register-nav"
            type="button"
            onClick={() => {
              setRegistrationOpen(true);
              setRegistrationError("");
              setRegistrationSuccess("");
            }}
          >
            <span>＋</span> Register
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">?</span>
            <strong>Need a hand?</strong>
            <p>Visit the help center for answers and support.</p>
            <a href="#help">Get support <span aria-hidden="true">→</span></a>
          </div>
          <button className="profile-button" type="button">
            <span className="avatar">JS</span>
            <span className="profile-copy"><strong>Jamie Smith</strong><small>Student account</small></span>
            <span className="profile-menu" aria-hidden="true">···</span>
          </button>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb">Pages <span>/</span> Overview</div>
          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label="Search">⌕</button>
            <button className="icon-button notification" type="button" aria-label="Notifications">♧</button>
            <span className="top-avatar">JS</span>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">MONDAY, OCTOBER 26, 2026</p>
            <h1>Good morning, Jamie <span aria-hidden="true">☀</span></h1>
            <p className="welcome-subtitle">Ready to make today count? Pick up where you left off.</p>
          </div>
          <button className="primary-button" type="button" onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}>
            Explore courses <span aria-hidden="true">→</span>
          </button>
        </section>

        <section className="stats" aria-label="Learning summary">
          <article className="stat-card">
            <span className="stat-icon purple">▤</span>
            <div><p>Enrolled courses</p><strong>06</strong><small>Across 3 categories</small></div>
          </article>
          <article className="stat-card">
            <span className="stat-icon green">✓</span>
            <div><p>Completed lessons</p><strong>24</strong><small><span className="positive">↑ 12%</span> this month</small></div>
          </article>
          <article className="stat-card">
            <span className="stat-icon amber">◷</span>
            <div><p>Learning streak</p><strong>5 days</strong><small>You're on a roll!</small></div>
          </article>
        </section>

        <section className="courses-section" id="courses">
          <div className="section-heading">
            <div><p className="eyebrow">YOUR LEARNING PATH</p><h2>Continue learning</h2></div>
            <a className="text-link" href="#all-courses">View all courses <span aria-hidden="true">→</span></a>
          </div>

          {error ? (
            <p className="status-message error" role="alert">Could not load courses: {error}</p>
          ) : courses.length === 0 ? (
            <p className="status-message">Loading your courses…</p>
          ) : (
            <div className="course-grid">
              {courses.map((course) => (
                <article className="course-card" key={course.id}>
                  <div className={`course-art ${course.color}`}>
                    <span className="course-category">{course.category}</span>
                    <span className="art-shape" aria-hidden="true">{course.color === "violet" ? "◒" : course.color === "blue" ? "⌘" : "✳"}</span>
                    <span className="art-caption">LEARN<br />SOMETHING<br />NEW</span>
                  </div>
                  <div className="course-info">
                    <p className="instructor">WITH {course.instructor.toUpperCase()}</p>
                    <h3>{course.title}</h3>
                    <div className="progress-label"><span>{course.progress}% complete</span><span>{Math.round(course.progress / 10)} of 10 lessons</span></div>
                    <div className="progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={course.progress} aria-valuemin="0" aria-valuemax="100">
                      <span style={{ width: `${course.progress}%` }} />
                    </div>
                    <button className="continue-button" type="button">Continue learning <span aria-hidden="true">→</span></button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {registrationOpen && (
        <div className="dialog-backdrop">
          <section
            className="registration-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-title"
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close registration"
              onClick={() => setRegistrationOpen(false)}
            >
              ×
            </button>
            <p className="eyebrow">JOIN CAMPUSLY</p>
            <h2 id="registration-title">Create an account</h2>
            <p className="registration-description">Choose your account type to get started.</p>

            <div className="role-options" aria-label="Account type">
              {["student", "staff"].map((role) => (
                <button
                  className={`role-option${registrationRole === role ? " selected" : ""}`}
                  type="button"
                  key={role}
                  aria-pressed={registrationRole === role}
                  onClick={() => setRegistrationRole(role)}
                >
                  <span className="role-icon" aria-hidden="true">{role === "student" ? "▤" : "♙"}</span>
                  <span><strong>{role === "student" ? "Student" : "Staff"}</strong><small>{role === "student" ? "I am here to learn" : "I teach or support learners"}</small></span>
                </button>
              ))}
            </div>

            <form className="registration-form" onSubmit={registerUser}>
              <label>
                Full name
                <input name="name" type="text" autoComplete="name" maxLength="100" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Password
                <input name="password" type="password" autoComplete="new-password" minLength="8" maxLength="72" required />
                <small>Use at least 8 characters.</small>
              </label>
              {registrationError && <p className="form-feedback error" role="alert">{registrationError}</p>}
              {registrationSuccess && <p className="form-feedback success" role="status">{registrationSuccess}</p>}
              <button className="primary-button register-submit" type="submit" disabled={registrationSubmitting}>
                {registrationSubmitting ? "Creating account…" : `Register as ${registrationRole}`}
                {!registrationSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
