import Icons from "../../assets/image.jsx";
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const allMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const monthlyData = {
  January: [
    { name: "Jan", users: 22 },
    { name: "Feb", users: 19 },
    { name: "Mar", users: 21 },
    { name: "Apr", users: 35 },
    { name: "May", users: 58 },
    { name: "Jun", users: 53 },
    { name: "Jul", users: 47 },
    { name: "Aug", users: 40 },
    { name: "Sep", users: 38 },
    { name: "Oct", users: 30 },
    { name: "Nov", users: 25 },
    { name: "Dec", users: 20 },
  ],
  February: [
    { name: "Jan", users: 18 },
    { name: "Feb", users: 28 },
    { name: "Mar", users: 36 },
    { name: "Apr", users: 45 },
    { name: "May", users: 51 },
    { name: "Jun", users: 48 },
    { name: "Jul", users: 42 },
    { name: "Aug", users: 38 },
    { name: "Sep", users: 33 },
    { name: "Oct", users: 29 },
    { name: "Nov", users: 23 },
    { name: "Dec", users: 18 },
  ],
  March: [
    { name: "Jan", users: 20 },
    { name: "Feb", users: 25 },
    { name: "Mar", users: 40 },
    { name: "Apr", users: 50 },
    { name: "May", users: 60 },
    { name: "Jun", users: 55 },
    { name: "Jul", users: 50 },
    { name: "Aug", users: 45 },
    { name: "Sep", users: 40 },
    { name: "Oct", users: 35 },
    { name: "Nov", users: 30 },
    { name: "Dec", users: 25 },
  ],
  April: [
    { name: "Jan", users: 15 },
    { name: "Feb", users: 20 },
    { name: "Mar", users: 30 },
    { name: "Apr", users: 40 },
    { name: "May", users: 50 },
    { name: "Jun", users: 48 },
    { name: "Jul", users: 44 },
    { name: "Aug", users: 40 },
    { name: "Sep", users: 36 },
    { name: "Oct", users: 32 },
    { name: "Nov", users: 28 },
    { name: "Dec", users: 24 },
  ],
  May: [
    { name: "Jan", users: 18 },
    { name: "Feb", users: 22 },
    { name: "Mar", users: 26 },
    { name: "Apr", users: 32 },
    { name: "May", users: 52 },
    { name: "Jun", users: 49 },
    { name: "Jul", users: 45 },
    { name: "Aug", users: 41 },
    { name: "Sep", users: 36 },
    { name: "Oct", users: 30 },
    { name: "Nov", users: 25 },
    { name: "Dec", users: 22 },
  ],
  June: [
    { name: "Jan", users: 21 },
    { name: "Feb", users: 24 },
    { name: "Mar", users: 28 },
    { name: "Apr", users: 34 },
    { name: "May", users: 44 },
    { name: "Jun", users: 59 },
    { name: "Jul", users: 48 },
    { name: "Aug", users: 43 },
    { name: "Sep", users: 39 },
    { name: "Oct", users: 33 },
    { name: "Nov", users: 27 },
    { name: "Dec", users: 22 },
  ],
  July: [
    { name: "Jan", users: 19 },
    { name: "Feb", users: 23 },
    { name: "Mar", users: 27 },
    { name: "Apr", users: 31 },
    { name: "May", users: 38 },
    { name: "Jun", users: 45 },
    { name: "Jul", users: 55 },
    { name: "Aug", users: 50 },
    { name: "Sep", users: 46 },
    { name: "Oct", users: 41 },
    { name: "Nov", users: 36 },
    { name: "Dec", users: 31 },
  ],
  August: [
    { name: "Jan", users: 23 },
    { name: "Feb", users: 26 },
    { name: "Mar", users: 29 },
    { name: "Apr", users: 34 },
    { name: "May", users: 42 },
    { name: "Jun", users: 49 },
    { name: "Jul", users: 51 },
    { name: "Aug", users: 59 },
    { name: "Sep", users: 52 },
    { name: "Oct", users: 45 },
    { name: "Nov", users: 38 },
    { name: "Dec", users: 32 },
  ],
  September: [
    { name: "Jan", users: 24 },
    { name: "Feb", users: 28 },
    { name: "Mar", users: 30 },
    { name: "Apr", users: 35 },
    { name: "May", users: 44 },
    { name: "Jun", users: 51 },
    { name: "Jul", users: 53 },
    { name: "Aug", users: 57 },
    { name: "Sep", users: 61 },
    { name: "Oct", users: 55 },
    { name: "Nov", users: 49 },
    { name: "Dec", users: 42 },
  ],
  October: [
    { name: "Jan", users: 20 },
    { name: "Feb", users: 22 },
    { name: "Mar", users: 25 },
    { name: "Apr", users: 28 },
    { name: "May", users: 36 },
    { name: "Jun", users: 40 },
    { name: "Jul", users: 44 },
    { name: "Aug", users: 48 },
    { name: "Sep", users: 53 },
    { name: "Oct", users: 60 },
    { name: "Nov", users: 58 },
    { name: "Dec", users: 54 },
  ],
  November: [
    { name: "Jan", users: 17 },
    { name: "Feb", users: 20 },
    { name: "Mar", users: 23 },
    { name: "Apr", users: 26 },
    { name: "May", users: 30 },
    { name: "Jun", users: 35 },
    { name: "Jul", users: 39 },
    { name: "Aug", users: 42 },
    { name: "Sep", users: 45 },
    { name: "Oct", users: 48 },
    { name: "Nov", users: 55 },
    { name: "Dec", users: 51 },
  ],
  December: [
    { name: "Jan", users: 16 },
    { name: "Feb", users: 18 },
    { name: "Mar", users: 20 },
    { name: "Apr", users: 25 },
    { name: "May", users: 28 },
    { name: "Jun", users: 32 },
    { name: "Jul", users: 35 },
    { name: "Aug", users: 38 },
    { name: "Sep", users: 42 },
    { name: "Oct", users: 45 },
    { name: "Nov", users: 48 },
    { name: "Dec", users: 52 },
  ],
};

const months = Object.keys(monthlyData);

// Fills all 12 months
const buildFullYearData = (partialData) => {
  const map = Object.fromEntries(partialData.map((d) => [d.name, d.users]));
  return allMonths.map((month) => ({
    name: month,
    users: map[month] ?? 0,
  }));
};

const Dashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState("January");

  const data = buildFullYearData(monthlyData[selectedMonth]);

  const box = [
    {
      title: "Total  user",
      img: Icons.das1,
      decimal: 120,
    },
    {
      title: "Total  Subs",
      img: Icons.das2,
      decimal: 110,
    },
    {
      title: "Total  med scanned",
      img: Icons.das3,
      decimal: 120,
    },
  ];
  return (
    <div className="min-h-[calc(100vh-90px)] font-Poppins bg-bgClr px-4 md:px-16 lg:px-20 pb-10">
      <h1 className="title  pt-5 md:pt-13.5">Dashboard</h1>

      {/* user, subscriber and total scanned of medicines  */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {box.map((b, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-[16px] border border-[#C8D9E5]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-x-4">
                <img src={b.img} alt={b.title} className="w-12" />
                <p className="text-textClr text-xl font-medium">{b.title}</p>
              </div>
              <p className="ml-12 text-3xl text-textClr font-semibold">
                {b.decimal}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* rechat section area  */}
      <div className="mt-16 bg-white p-4 rounded-[16px]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-md font-semibold text-gray-700">
            Users overtime
          </h3>
          <select
            className="text-sm border border-gray-300 rounded px-2 py-1 text-gray-600"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
        <ResponsiveContainer width="100%" height={350} >
          <LineChart data={data}>
            <CartesianGrid stroke="#e5e7eb" vertical={true} horizontal={true} />
            <XAxis dataKey="name" stroke="#999" />
            <YAxis stroke="#999" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="users"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2, fill: "#2563eb", stroke: "#fff" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
