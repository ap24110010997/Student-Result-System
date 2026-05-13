import React from "react";
import { BarChart3, Home, LineChart, Pencil, Target, Trophy } from "lucide-react";

const analyticsItems = [
  { id: "gpa-trend", label: "GPA Trend", icon: LineChart },
  { id: "rank", label: "Rank & Percentile", icon: Trophy },
  { id: "gpa-calculator", label: "GPA Calculator", icon: Target },
  { id: "subject-analytics", label: "Subject Analytics", icon: BarChart3 },
];

function AnalyticsNavigation({ userRole, activeSection, onSectionChange }) {
  const homeLabel = userRole === "admin" ? "Admin Dashboard" : "Student Results";

  const renderButton = ({ id, label, icon: Icon }) => (
    <button
      key={id}
      type="button"
      className={`analytics-nav-button ${activeSection === id ? "is-active" : ""}`}
      onClick={() => onSectionChange(id)}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );

  return (
    <section className="analytics-nav-panel" aria-label="Portal sections">
      <div className="analytics-nav-group">
        <p className="analytics-nav-label">Portal</p>
        {renderButton({ id: "home", label: homeLabel, icon: Home })}
      </div>

      <div className="analytics-nav-group">
        <p className="analytics-nav-label">Analytics</p>
        <div className="analytics-nav-list">{analyticsItems.map(renderButton)}</div>
      </div>

      {userRole === "admin" && (
        <div className="analytics-nav-group">
          <p className="analytics-nav-label">Admin</p>
          {renderButton({ id: "admin-bulk-marks", label: "Bulk Marks Entry", icon: Pencil })}
        </div>
      )}
    </section>
  );
}

export default AnalyticsNavigation;
