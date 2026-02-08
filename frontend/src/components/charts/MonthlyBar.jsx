import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MonthlyBar({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const data = Object.values(
    expenses.reduce((acc, curr) => {
      const month = new Date(curr.date).toLocaleString("default", {
        month: "short",
      });

      acc[month] = acc[month] || { month, total: 0 };
      acc[month].total += curr.amount;
      return acc;
    }, {})
  );

  if (data.length === 0) {
    return (
      <p className="text-gray-500 text-sm italic">
        Add expenses to see monthly trends.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <XAxis
          dataKey="month"
          stroke="#9ca3af"
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#9ca3af"
          tickLine={false}
          axisLine={false}
        />

        <Tooltip
          contentStyle={{
            backgroundColor: "#020617",
            border: "1px solid #1e293b",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#e5e7eb" }}
        />

        <Bar
          dataKey="total"
          fill="#22c55e"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
