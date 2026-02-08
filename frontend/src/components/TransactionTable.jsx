import formatCurrency from "../utils/formatCurrancy";

export default function TransactionTable({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <p className="text-gray-500 text-sm italic">
        No transactions yet. Start by adding one.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-gray-400 border-b border-slate-800">
          <tr>
            <th className="text-left py-3">Date</th>
            <th className="text-left">Category</th>
            <th className="text-left">Note</th>
            <th className="text-right">Amount</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t) => (
            <tr
              key={t._id}
              className="border-b border-slate-900 hover:bg-slate-900/60 transition-colors"
            >
              {/* Date */}
              <td className="py-3">
                {new Date(t.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>

              {/* Category */}
              <td className="capitalize">{t.category}</td>

              {/* Note */}
              <td className="text-gray-400">{t.note || "-"}</td>

              {/* Amount */}
              <td
                className={`text-right font-medium ${
                  t.type === "income"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {formatCurrency(t.amount)}
              </td>

              {/* Delete */}
              <td className="text-right">
                <button
                  onClick={() => onDelete(t._id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                  title="Delete transaction"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
