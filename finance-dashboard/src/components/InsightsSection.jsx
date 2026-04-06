import React from "react";
import { Moon, Sun, Download, Plus, ShieldCheck } from "lucide-react";

function Header({
  role,
  setRole,
  darkMode,
  setDarkMode,
  onAdd,
  onExportCSV,
  onExportJSON
}) {
  return (
    <header className="topbar card">
      <div>
        <h1 className="app-title">FinSight Pro</h1>
        <p className="app-subtitle">
          Finance Dashboard UI with summary, charts, transactions, insights, and role-based interface
        </p>
      </div>

      <div className="topbar-actions">
        <div className="role-box">
          <ShieldCheck size={16} />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button className="btn secondary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          {darkMode ? "Light" : "Dark"}
        </button>

        <button className="btn secondary" onClick={onExportCSV}>
          <Download size={16} />
          CSV
        </button>

        <button className="btn secondary" onClick={onExportJSON}>
          <Download size={16} />
          JSON
        </button>

        {role === "admin" && (
          <button className="btn primary" onClick={onAdd}>
            <Plus size={16} />
            Add Transaction
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;