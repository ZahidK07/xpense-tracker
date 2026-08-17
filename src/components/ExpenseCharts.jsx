import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#a000ff", "#ff9800", "#ffe600"];

function ExpenseCharts({ expenses, onlyBarChart = false }) {
  // --------------------------------
  // CATEGORY TOTALS
  // --------------------------------

  const foodTotal = expenses
    .filter((expense) => expense.category === "Food")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const entertainmentTotal = expenses
    .filter((expense) => expense.category === "Entertainment")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const travelTotal = expenses
    .filter((expense) => expense.category === "Travel")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  // --------------------------------
  // CHART DATA
  // --------------------------------

  const chartData = [
    {
      name: "Food",
      value: foodTotal,
    },
    {
      name: "Entertainment",
      value: entertainmentTotal,
    },
    {
      name: "Travel",
      value: travelTotal,
    },
  ];

  // --------------------------------
  // BAR DATA
  // --------------------------------

  const barData = [
    {
      category: "Food",
      amount: foodTotal,
    },
    {
      category: "Entertainment",
      amount: entertainmentTotal,
    },
    {
      category: "Travel",
      amount: travelTotal,
    },
  ];

  // --------------------------------
  // BAR CHART ONLY
  // --------------------------------

  if (onlyBarChart) {
    return (
      <div className="bar-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={barData}
            layout="vertical"
            margin={{
              top: 10,
              right: 20,
              left: 10,
              bottom: 10,
            }}
          >
            <XAxis type="number" hide />

            <YAxis
              dataKey="category"
              type="category"
              width={115}
              tick={{
                fontSize: 14,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Bar
              dataKey="amount"
              fill="#8d83d5"
              barSize={28}
              radius={[0, 2, 2, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // --------------------------------
  // MAIN PIE CHART
  // --------------------------------

  return (
    <div className="chart-area">
      <div className="pie-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={85}
              stroke="#ffffff"
              strokeWidth={1}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}

      <div className="chart-legend">
        <div>
          <span className="legend-box food" />
          Food
        </div>

        <div>
          <span className="legend-box entertainment" />
          Entertainment
        </div>

        <div>
          <span className="legend-box travel" />
          Travel
        </div>
      </div>
    </div>
  );
}

export default ExpenseCharts;
