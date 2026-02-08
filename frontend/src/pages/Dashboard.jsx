import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import AddExpenseModal from "../components/AddExpenseModal";
import TransactionTable from "../components/TransactionTable";
import CategoryPie from "../components/charts/CategoryPie";
import MonthlyBar from "../components/charts/MonthlyBar";

import {
  fetchTransactions,
  addTransactionAPI,
  deleteTransactionAPI,
} from "../services/api";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const data = await fetchTransactions();
    setTransactions(data);
  };

  const addTransaction = async (txn) => {
    await addTransactionAPI(txn);
    setIsModalOpen(false);
    loadTransactions();
  };

  const deleteTransaction = async (id) => {
    await deleteTransactionAPI(id);
    setTransactions((prev) => prev.filter((t) => t._id !== id));
  };

  // ===== Stats calculation =====
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netAmount = income - expense;
  const isOverspent = netAmount < 0;

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200">
      <Navbar />

      <main className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Good Evening 👋</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-500 text-black px-4 py-2 rounded
                       hover:bg-green-400 transition-colors"
          >
            + Add Transaction
          </button>
        </div>

        {/* ===== STATS + CHARTS WRAPPER ===== */}
        <div className="bg-slate-900/60 rounded-2xl p-6 mb-8">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <StatCard
              title="Total Income"
              amount={income}
              color="text-green-400"
            />
            <StatCard
              title="Total Expense"
              amount={expense}
              color="text-red-400"
            />
            <StatCard
              title={isOverspent ? "Overspent" : "Savings"}
              amount={Math.abs(netAmount)}
              color={isOverspent ? "text-red-400" : "text-green-300"}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="bg-gradient-to-br from-slate-900 to-slate-950
                         border border-slate-800 rounded-xl p-5
                         min-h-[300px] shadow-md shadow-black/30"
            >
              <h3 className="text-sm text-gray-400 mb-3">
                Spending by Category
              </h3>
              <CategoryPie transactions={transactions} />
            </div>

            <div
              className="bg-gradient-to-br from-slate-900 to-slate-950
                         border border-slate-800 rounded-xl p-5
                         min-h-[300px] shadow-md shadow-black/30"
            >
              <h3 className="text-sm text-gray-400 mb-3">
                Monthly Expenses
              </h3>
              <MonthlyBar transactions={transactions} />
            </div>
          </div>
        </div>
        {/* ===== END STATS + CHARTS ===== */}

        {/* Transactions */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4">
            Recent Transactions
          </h3>
          <TransactionTable
            transactions={transactions}
            onDelete={deleteTransaction}
          />
        </div>
      </main>

      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  );
}
