import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import Dashboard from '@/pages/Dashboard';
import Parties from '@/pages/Parties';
import NewParty from '@/pages/NewParty';
import Sales from '@/pages/Sales';
import NewInvoice from '@/pages/NewInvoice';
import Items from '@/pages/Items';
import NewItem from '@/pages/NewItem';
import Purchases from '@/pages/Purchases';
import NewPurchase from '@/pages/NewPurchase';
import Reports from '@/pages/Reports';
import SalesReport from '@/pages/reports/SalesReport';
import PurchaseReport from '@/pages/reports/PurchaseReport';
import StockSummaryReport from '@/pages/reports/StockSummaryReport';
import PnlReport from '@/pages/reports/PnlReport';
import Payments from '@/pages/Payments';
import NewPayment from '@/pages/NewPayment';
import CashFlowReport from '@/pages/reports/CashFlowReport';
import PartyLedgerReport from '@/pages/reports/PartyLedgerReport';
import DayBookReport from '@/pages/reports/DayBookReport';
import { Menu } from 'lucide-react';
import Login from '@/pages/Login';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

function App() {
  const { loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-100">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/*" element={<MainApp />} />
      </Route>
    </Routes>
  );
}

const MainApp = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header>
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="md:hidden p-2 text-gray-500 rounded-md hover:text-gray-900 hover:bg-gray-100"
            >
              <Menu size={24} />
            </button>
        </Header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/parties" element={<Parties />} />
            <Route path="/parties/new" element={<NewParty />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/sales/new" element={<NewInvoice />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/purchases/new" element={<NewPurchase />} />
            <Route path="/items" element={<Items />} />
            <Route path="/items/new" element={<NewItem />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/payments/new" element={<NewPayment />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/sales" element={<SalesReport />} />
            <Route path="/reports/purchases" element={<PurchaseReport />} />
            <Route path="/reports/stock" element={<StockSummaryReport />} />
            <Route path="/reports/pnl" element={<PnlReport />} />
            <Route path="/reports/cash-flow" element={<CashFlowReport />} />
            <Route path="/reports/party-ledger" element={<PartyLedgerReport />} />
            <Route path="/reports/day-book" element={<DayBookReport />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
