// src/App.jsx
import { Toaster } from "react-hot-toast";
import { useRegistrations } from "./hooks/useRegistrations";
import RegistrationForm from "./components/RegistrationForm";
import RegistrationList from "./components/RegistrationList";

export default function App() {
  const {
    registrations,
    loading,
    submitting,
    eventFilter,
    setEventFilter,
    handleRegister,
    handleCancel,
  } = useRegistrations();

  return (
    <>
      {/* Toast notifications (top-center) */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#1a1a2e",
            color: "#e0e0e0",
            border: "1px solid #e94560",
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.85rem",
          },
        }}
      />

      <div className="app-layout">
        {/* ── Hero header ─────────────────────────────────────────────── */}
        <header className="site-header">
          <div className="header-inner">
            <div className="logo">
              <span className="logo-bracket">[</span>
              EVT
              <span className="logo-bracket">]</span>
            </div>
            <div className="header-text">
              <h1>Event Registration</h1>
              <p>Fr. Conceicao Rodrigues College of Engineering</p>
            </div>
            <div className="header-stats">
              <div className="stat">
                <span className="stat-num">{registrations.length}</span>
                <span className="stat-label">Registered</span>
              </div>
            </div>
          </div>
        </header>

        {/* ── Main content ─────────────────────────────────────────────── */}
        <main className="main-content">
          <div className="form-col">
            <RegistrationForm onSubmit={handleRegister} submitting={submitting} />
          </div>
          <div className="list-col">
            <RegistrationList
              registrations={registrations}
              loading={loading}
              onCancel={handleCancel}
              eventFilter={eventFilter}
              onFilterChange={setEventFilter}
            />
          </div>
        </main>

        <footer className="site-footer">
          <p>SE Computer Engineering · Full Stack Development · Experiment 6</p>
        </footer>
      </div>
    </>
  );
}
