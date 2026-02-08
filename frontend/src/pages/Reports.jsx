import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TransactionTable from "../components/TransactionTable";
import StatCard from "../components/StatCard";
import formatCurrency from "../utils/formatCurrancy";
import { fetchTransactions } from "../services/api";

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [month, setMonth] = useState("all");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetchTransactions().then(setTransactions);
  }, []);

  // ===== Filters =====
  const filtered = transactions.filter((t) => {
    const txMonth = new Date(t.date).getMonth();
    const txCategory = t.category;

    return (
      (month === "all" || Number(month) === txMonth) &&
      (category === "all" || category === txCategory)
    );
  });

  // ===== Calculations =====
  const income = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expense = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const netAmount = income - expense;
  const isOverspent = netAmount < 0;

  const categories = [...new Set(transactions.map((t) => t.category))];

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200">
      <Navbar />

      <main className="p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Reports</h2>

        {/* ===== Filters ===== */}
        <div className="flex flex-wrap gap-4 mb-8">
          <select
            className="bg-slate-950 border border-slate-800 rounded px-3 py-2"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option value="all">All Months</option>
            {Array.from({ length: 12 }).map((_, i) => (
              <option key={i} value={i}>
                {new Date(0, i).toLocaleString("default", {
                  month: "long",
                })}
              </option>
            ))}
          </select>

          <select
            className="bg-slate-950 border border-slate-800 rounded px-3 py-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* ===== Summary Cards ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Income"
            amount={income}
            color="text-green-400"
          />
          <StatCard
            title="Expense"
            amount={expense}
            color="text-red-400"
          />
          <StatCard
            title={isOverspent ? "Overspent" : "Savings"}
            amount={Math.abs(netAmount)}
            color={isOverspent ? "text-red-400" : "text-green-300"}
          />
        </div>

        {/* ===== Transactions Table ===== */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No transactions found for selected filters.
            </p>
          ) : (
            <TransactionTable
              transactions={filtered}
              onDelete={() => {}}
            />
          )}
        </div>
      </main>
    </div>
  );
}
