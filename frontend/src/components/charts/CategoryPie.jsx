import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#22c55e", "#38bdf8", "#f59e0b", "#a78bfa", "#ef4444"];

export default function CategoryPie({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const data = Object.values(
    expenses.reduce((acc, curr) => {
      acc[curr.category] = acc[curr.category] || {
        name: curr.category,
        value: 0,
      };
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  if (data.length === 0) {
    return (
      <p className="text-gray-500 text-sm italic">
        Add expenses to see category insights.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
            label={({ name, value }) => `${name}: ₹${value}`}

        >
          {data.map((_, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip
          contentStyle={{
            backgroundColor: "#020617",
            border: "1px solid #1e293b",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#e5e7eb" }}
        />

        <Legend verticalAlign="bottom" height={36} />
      </PieChart>
    </ResponsiveContainer>
  );
}
