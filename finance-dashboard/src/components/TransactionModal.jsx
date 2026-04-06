import React from "react";

function InsightsSection({
  highestSpendingCategory,
  monthlyComparison,
  quickInsight,
  role,
  formatCurrency
}) {
  return (
    <div className="insights-column">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>Insights</h2>
            <p>Useful observations from the current data</p>
          </div>
        </div>

        <div className="insight-box">
          <h4>Highest Spending Category</h4>
          <p>
            {highestSpendingCategory
              ? `${highestSpendingCategory.name} (${formatCurrency(highestSpendingCategory.value)})`
              : "No expense data"}
          </p>
        </div>

        <div className="insight-box">
          <h4>Monthly Comparison</h4>
          <p>
            {monthlyComparison
              ? `Income ${
                  monthlyComparison.incomeDiff >= 0 ? "increased" : "decreased"
                } by ${formatCurrency(Math.abs(monthlyComparison.incomeDiff))},
                 Expense ${
                   monthlyComparison.expenseDiff >= 0 ? "increased" : "decreased"
                 } by ${formatCurrency(Math.abs(monthlyComparison.expenseDiff))}.`
              : "Not enough monthly data"}
          </p>
        </div>

        <div className="insight-box">
          <h4>Quick Observation</h4>
          <p>{quickInsight}</p>
        </div>
      </div>

      <div className="card">
        <div className="section-head">
          <div>
            <h2>Role Based UI</h2>
            <p>Frontend-only simulation</p>
          </div>
        </div>

        <div className="insight-box">
          <h4>Current Role</h4>
          <p className="capitalize">{role}</p>
        </div>

        <div className="insight-box">
          <h4>Access</h4>
          <p>
            {role === "admin"
              ? "Admin can add, edit, delete, and export transactions."
              : "Viewer can only view data, charts, and insights."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default InsightsSection;