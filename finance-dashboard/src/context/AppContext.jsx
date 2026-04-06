export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

export const downloadFile = (content, fileName, type) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportToCSV = (transactions) => {
  const headers = ["id", "date", "description", "amount", "category", "type"];
  const rows = transactions.map((t) =>
    [t.id, t.date, t.description, t.amount, t.category, t.type].join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  downloadFile(csv, "transactions.csv", "text/csv;charset=utf-8;");
};

export const exportToJSON = (transactions) => {
  downloadFile(
    JSON.stringify(transactions, null, 2),
    "transactions.json",
    "application/json"
  );
};

export const getMonthlyTrend = (transactions) => {
  const map = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("en-IN", {
      month: "short",
      year: "numeric"
    });

    if (!map[month]) {
      map[month] = { month, income: 0, expense: 0, balance: 0 };
    }

    if (t.type === "income") map[month].income += Number(t.amount);
    if (t.type === "expense") map[month].expense += Number(t.amount);
    map[month].balance = map[month].income - map[month].expense;
  });

  return Object.values(map).sort(
    (a, b) => new Date(`1 ${a.month}`) - new Date(`1 ${b.month}`)
  );
};

export const getCategoryBreakdown = (transactions) => {
  const map = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!map[t.category]) map[t.category] = 0;
      map[t.category] += Number(t.amount);
    });

  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

export const getSummary = (transactions) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return {
    income,
    expenses,
    balance: income - expenses
  };
};

export const getInsights = (transactions) => {
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);

  const highestCategory =
    categoryBreakdown.length > 0
      ? categoryBreakdown.reduce((max, item) =>
          item.value > max.value ? item : max
        )
      : null;

  let monthlyComparison = "Not enough monthly data";
  if (monthlyTrend.length >= 2) {
    const last = monthlyTrend[monthlyTrend.length - 1];
    const prev = monthlyTrend[monthlyTrend.length - 2];
    const diff = last.expense - prev.expense;

    monthlyComparison =
      diff > 0
        ? `Expenses increased by ${formatCurrency(diff)} compared to last month.`
        : diff < 0
        ? `Expenses decreased by ${formatCurrency(Math.abs(diff))} compared to last month.`
        : "Expenses stayed the same as last month.";
  }

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savingsRate =
    totalExpenses === 0
      ? "Strong saving pattern"
      : (() => {
          const { income, balance } = getSummary(transactions);
          if (income === 0) return "No income data available";
          const rate = ((balance / income) * 100).toFixed(1);
          return `Savings rate is ${rate}% of total income.`;
        })();

  return {
    highestCategory: highestCategory
      ? `${highestCategory.name} (${formatCurrency(highestCategory.value)})`
      : "No expense data",
    monthlyComparison,
    savingsRate
  };
};