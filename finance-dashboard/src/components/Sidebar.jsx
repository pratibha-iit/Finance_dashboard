import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import ChartsSection from "./components/ChartsSection";
import TransactionsSection from "./components/TransactionsSection";
import InsightsSection from "./components/InsightsSection";
import TransactionModal from "./components/TransactionModal";
import { useApp } from "./context/AppContext";

function App() {
  const { isModalOpen } = useApp();

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Header />
        <SummaryCards />
        <ChartsSection />
        <div className="grid-two">
          <TransactionsSection />
          <InsightsSection />
        </div>
      </main>

      {isModalOpen && <TransactionModal />}
    </div>
  );
}

export default App;