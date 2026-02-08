import formatCurrency from "../utils/formatCurrancy";

export default function StatCard({
  title,
  amount = 0,
  color = "text-gray-200",
}) {
const isNegative = title === "Overspent";


  return (
    <div
      className="
        bg-gradient-to-br from-slate-900 to-slate-950
        border border-slate-800
        rounded-xl p-5
        shadow-lg shadow-black/40
        min-h-[110px]
        flex flex-col justify-between
      "
    >
      {/* Title */}
      <p className="text-gray-400 text-sm">{title}</p>

      {/* Amount */}
      <div className="flex items-center gap-2 mt-2">
        <h2 className={`text-2xl font-bold ${color}`}>
          {formatCurrency(Math.abs(amount))}
        </h2>

        {/* Trend Indicator (optional visual) */}
        {isNegative && (
          <span className="text-red-400 text-sm">▼</span>
        )}
        {!isNegative && amount > 0 && (
          <span className="text-green-400 text-sm">▲</span>
        )}
      </div>
    </div>
  );
}
