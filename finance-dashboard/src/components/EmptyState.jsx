import React from "react";

function SummaryCard({ title, value, subtitle, icon, className = "" }) {
  return (
    <div className={`card summary-card ${className}`}>
      <div className="summary-header">
        <div>
          <p className="summary-title">{title}</p>
          <h3 className="summary-value">{value}</h3>
          <p className="summary-subtitle">{subtitle}</p>
        </div>
        <div className="summary-icon">{icon}</div>
      </div>
    </div>
  );
}

export default SummaryCard;