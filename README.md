# FinSight Pro

FinSight Pro is a responsive finance dashboard UI built with React and Vite. It helps users track their financial activity through summary cards, charts, transaction management, filtering, and basic role-based interface behavior.

This project was created as a frontend assignment submission to demonstrate UI design, component structure, state management, responsiveness, and user experience.

---

## Features

### Dashboard Overview
- Total Balance summary card
- Total Income summary card
- Total Expenses summary card
- Transaction count card
- Time-based balance trend chart
- Spending breakdown pie chart
- Monthly income vs expense bar chart

### Transactions Section
- View transactions in a table
- Search transactions
- Filter by type
- Filter by category
- Sort by newest, oldest, amount high-low, and amount low-high

### Role-Based UI
- Viewer role can only view data
- Admin role can add, edit, and delete transactions
- Role switching available through dropdown

### Insights Section
- Highest spending category
- Monthly comparison insight
- Quick spending observation
- Role-based access explanation

### Extra Enhancements
- Dark mode toggle
- Local storage persistence
- Export transactions as CSV
- Export transactions as JSON
- Responsive layout
- Empty state handling

---

## Tech Stack

- React
- Vite
- Recharts
- Framer Motion
- Lucide React
- Plain CSS

---

## Project Structure

```text
finsight-pro/
├─ package.json
├─ index.html
├─ README.md
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  ├─ data/
│  │  └─ transactions.js
│  └─ components/
│     ├─ Header.jsx
│     ├─ SummaryCard.jsx
│     ├─ ChartsSection.jsx
│     ├─ TransactionsSection.jsx
│     ├─ InsightsSection.jsx
│     ├─ TransactionModal.jsx
│     └─ EmptyState.jsx
