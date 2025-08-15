"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  AreaChart,
  Area,
} from "recharts";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip as RechartsTooltip,
//   ResponsiveContainer,
// } from "recharts";
import {
  ComposableMap,
  Geographies,
  Geography,
  Annotation,
} from "react-simple-maps";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Legend,
  BarElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

import "chart.js/auto";
import Images from "@/assets/Requirements/Requirements";

const dataBar = [
  { name: "Mon", uv: 100 },
  { name: "Tue", uv: 120 },
  { name: "Wed", uv: 200 },
  { name: "Thu", uv: 150 },
  { name: "Fri", uv: 130 },
];

function CardWithChart({
  title,
  value,
  change,
  showGraph = false,
  icon,
  color,
  data,
}) {
  return (
    <div className="bg-white p-2 rounded-lg shadow-md w-full h-[90px] flex items-center justify-between cursor-pointer">
      <div className="flex flex-col justify-between">
        <h4 className="text-lg font-bold">{data}</h4>
        <p className="text-xs font-semibold">{title}</p>
        {/* <p
          className={`text-xs ${
            change > 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          {change > 0 ? `+${change}%` : `${change}%`}
        </p> */}
      </div>
      <div className="flex items-center">
        {/* Conditionally render graph or icon */}
        {!showGraph ? (
          <div className="h-12 w-12 flex items-center justify-center text-2xl text-gray-400">
            <Image src={icon} alt="" /> {/* Displays the passed icon */}
          </div>
        ) : (
          <div className="w-[60px] h-[50px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataBar}>
                <Bar
                  dataKey="uv"
                  fill={color}
                  radius={[10, 10, 0, 0]}
                  barSize={6}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
export default CardWithChart;

export function CardWithChart2({
  title,
  value,
  change,
  showGraph = false,
  icon,
  color,
  hidden = false,
  data,
}) {
  return (
    <div
      className={`bg-white p-2 rounded-lg shadow-md h-[90px] w-full flex items-center justify-between cursor-pointer  ${
        hidden ? "hidden md:flex" : ""
      }`}
    >
      <div className="flex flex-col justify-between">
        <h4 className="text-lg font-bold">{data}</h4>
        <p className="text-xs font-semibold">{title}</p>
        {/* <p
          className={`text-xs ${
            change > 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          {change > 0 ? `+${change}%` : `${change}%`}
        </p> */}
      </div>
      <div className="flex items-center">
        {/* Conditionally render graph or icon */}
        {!showGraph ? (
          <div className="h-12 w-12 flex items-center justify-center text-2xl text-gray-400">
            <Image src={icon} alt="" /> {/* Displays the passed icon */}
          </div>
        ) : (
          <div className="w-[60px] h-[50px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataBar}>
                <Bar
                  dataKey="uv"
                  fill={color}
                  radius={[10, 10, 0, 0]}
                  barSize={6}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

// export const OrdersOverTime = () => {
//   const data = {
//     labels: ['4am', '5am', '6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm'],
//     datasets: [
//       {
//         label: 'May 22',
//         data: [10, 20, 30, 25, 40, 50, 45, 35, 40, 50, 55, 45],
//         borderColor: '#007bff',
//         fill: false,
//         pointBackgroundColor: '#fff',
//         pointBorderColor: '#007bff',
//       },
//       {
//         label: 'May 21',
//         data: [5, 10, 15, 20, 25, 30, 35, 30, 40, 35, 30, 25],
//         borderColor: '#cccccc',
//         fill: false,
//       }
//     ]
//   };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     scales: {
//       x: {
//         grid: {
//           display: false
//         }
//       },
//       y: {
//         beginAtZero: true,
//         grid: {
//           color: '#666666'
//         }
//       }
//     },
//     plugins: {
//       legend: {
//         display: false // Disable legend display
//       }
//     }
//   };

//   return (
//     <div className="4K-devive:w-[1550px] 2K-devive:w-[1150px] 2xl:w-[755px] md:h-[297px] xl:w-[670px] md:w-[650px] sm:w-[500px] sm:h-[250px] w-[260px] sm:mt-0 mt-[60px] h-[200px] cursor-pointer">
//       <Line data={data} options={options} />
//     </div>
//   );
// };

export const OrdersOverTime = ({ graphData }) => {
  // const data = {
  //   labels: [
  //     "4am",
  //     "5am",
  //     "6am",
  //     "7am",
  //     "8am",
  //     "9am",
  //     "10am",
  //     "11am",
  //     "12pm",
  //     "1pm",
  //     "2pm",
  //     "3pm",
  //   ],
  //   datasets: [
  //     {
  //       label: "May 22",
  //       data: [10, 20, 30, 25, 40, 50, 45, 35, 40, 50, 55, 45],
  //       borderColor: "#007bff",
  //       fill: false,
  //       pointBackgroundColor: "#fff",
  //       pointBorderColor: "#007bff",
  //     },
  //     {
  //       label: "May 21",
  //       data: [5, 10, 15, 20, 25, 30, 35, 30, 40, 35, 30, 25],
  //       borderColor: "#cccccc",
  //       fill: false,
  //     },
  //   ],
  // };

  // const options = {
  //   responsive: true,
  //   maintainAspectRatio: false,
  //   scales: {
  //     x: {
  //       grid: {
  //         display: false,
  //       },
  //     },
  //     y: {
  //       beginAtZero: true,
  //       grid: {
  //         color: "#666666",
  //       },
  //     },
  //   },
  //   plugins: {
  //     legend: {
  //       display: false, // Disable legend display
  //     },
  //   },
  // };

  const labels = graphData?.map((item) => item.date);
  const orderCounts = graphData?.map((item) => item.orders);

  const data = {
    labels,
    datasets: [
      {
        label: "Orders",
        data: orderCounts,
        borderColor: "#007bff",
        fill: false,
        pointBackgroundColor: "#fff",
        pointBorderColor: "#007bff",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#666666",
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="sm:h-[300px] h-[230px] w-[99%] sm:mt-0 mt-[30px] cursor-pointer">
      <Line data={data} options={options} />
    </div>
  );
};

const data = [
  { name: "12", value: 800 },
  { name: "13", value: 1500 },
  { name: "14", value: 2000 },
  { name: "15", value: 2525 },
  { name: "16", value: 2300 },
  { name: "17", value: 2600 },
  { name: "18", value: 2600 },
];

export const BarChartComponent = ({ graphData }) => {
  return (
    <div
      style={{
        backgroundColor: "",
        padding: "10px",
        border: "none",
        width: "250px",
        height: "240px",
      }}
      className="mx-auto overflow-x-auto -ml-4 scrollbar-hide"
      tabIndex={-1}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={graphData}
          margin={{ top: 0, right: 10, left: 10, bottom: 20 }}
          barCategoryGap="20%" // Increase gap between bars
        >
          <XAxis
            dataKey="date"
            tick={{ fill: "#FFFFFF" }}
            tickLine={false}
            axisLine={false}
          />
          <RechartsTooltip
            cursor={false}
            contentStyle={{ backgroundColor: "#333", border: "none" }}
          />
          <Bar
            dataKey="sales"
            fill="#00C49F"
            barSize={12}
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const totalStars = 5;

  return (
    <div className="flex space-x-1">
      {[...Array(totalStars)].map((_, index) => (
        <svg
          key={index}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`w-6 h-6 ${
            index < fullStars
              ? "text-yellow-400"
              : index === fullStars && halfStar
              ? "text-yellow-400"
              : "text-gray-400"
          }`}
        >
          {index < fullStars || (index === fullStars && halfStar) ? (
            <path d="M12 2.25l3.09 6.26L22 9.67l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.54l-5-4.87 6.91-1.16L12 2.25z" />
          ) : (
            <path
              d="M12 17.27l-6.18 3.73L7 14.54 2 9.67l6.91-1.16L12 2.25l3.09 6.26L22 9.67l-5 4.87L18.18 21z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          )}
          {index === fullStars && halfStar && (
            <path d="M12 2.25l3.09 6.26L22 9.67l-5 4.87L18.18 21 12 17.27V2.25z" />
          )}
        </svg>
      ))}
    </div>
  );
};

const Data = [
  { month: "Jan", value1: 450, value2: 200 },
  { month: "Feb", value1: 300, value2: 150 },
  { month: "Mar", value1: 400, value2: 100 },
  { month: "Apr", value1: 470, value2: 250 },
  { month: "May", value1: 480, value2: 200 },
  { month: "Jun", value1: 360, value2: 180 },
  { month: "Jul", value1: 420, value2: 200 },
  { month: "Aug", value1: 460, value2: 170 },
  { month: "Sep", value1: 400, value2: 150 },
  { month: "Oct", value1: 430, value2: 180 },
  { month: "Nov", value1: 460, value2: 160 },
  { month: "Dec", value1: 380, value2: 120 },
];

const SalesTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 rounded shadow">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-xs text-purple-700">Sales: Rs. {payload[0].value}</p>
      </div>
    );
  }

  return null;
};

export const ResponsiveAreaChart = ({ graphData }) => {
  return (
    <div style={{ width: "100%", height: "256px" }}>
      <ResponsiveContainer>
        <AreaChart
          data={graphData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <RechartsTooltip content={<SalesTooltip />} />
          <Area
            type="monotone"
            dataKey="totalSales"
            stroke="#8884d8"
            fill="#8884d8"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ResponsiveBarChart = ({ graphData }) => {
  const [filteredData, setFilteredData] = useState(Data);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 640) {
        // Show only specific months on small screens
        setFilteredData(
          Data.filter((item) =>
            ["Feb", "May", "Jul", "Sep", "Dec"].includes(item.month)
          )
        );
      } else {
        // Show all data on larger screens
        setFilteredData(Data);
      }
    };

    // Initial check
    handleResize();
    // Listen for window resize events
    window.addEventListener("resize", handleResize);

    // Cleanup event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-[100%] h-64 sm:h-80 md:h-96 lg:h-128 bg-custom-purple rounded-lg">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={graphData}
          margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
        >
          <CartesianGrid
            horizontal={true}
            vertical={false}
            strokeDasharray="3 3"
            stroke="#8884d8"
          />
          <XAxis dataKey="label" stroke="#ffffff" tickMargin={10} />
          <YAxis stroke="#ffffff" tickMargin={10} axisLine={false} />
          <RechartsTooltip
            contentStyle={{
              backgroundColor: "#333",
              color: "#ffffff",
              borderRadius: "5px",
            }}
            cursor={false}
          />
          <Bar
            dataKey="newCustomers"
            fill="#ccccff"
            radius={[10, 10, 0, 0]}
            barSize={10}
            name="New Customers"
          />
          <Bar
            dataKey="returningCustomers"
            fill="#4d79ff"
            radius={[10, 10, 0, 0]}
            barSize={10}
            name="Returning Customers"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
    // <div style={{ width: '100%', height: "256px" }}>
    //     <ResponsiveContainer>
    //       <AreaChart
    //         data={Data}
    //         margin={{
    //           top: 10,
    //           right: 30,
    //           left: 0,
    //           bottom: 0,
    //         }}
    //       >
    //         <CartesianGrid strokeDasharray="3 3" />
    //         <XAxis dataKey="name" />
    //         <YAxis />
    //         <RechartsTooltip />
    //         <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
    //       </AreaChart>
    //     </ResponsiveContainer>
    //   </div>
  );
};

export const StatsCard = ({ data }) => {
  const stats = [
    {
      title: "Existing Users",
      number: "5,653",
      change: "22.45%",
      increase: true,
    },
    {
      title: "New Users",
      number: "1,650",
      change: "15.34%",
      increase: true,
    },
    {
      title: "Total Visits",
      number: "9,504",
      change: "18.25%",
      increase: false,
    },
    {
      title: "Unique Visits",
      number: "5,423",
      change: "10.24%",
      increase: false,
    },
  ];

  return (
    <div className="bg-custom-purple w-full p-3 rounded-lg">
      <div className="flex flex-col sm:flex-row justify-between text-white gap-4 sm:gap-0">
        <div className="w-full sm:w-1/4 p-2 border-b sm:border-b-0 sm:border-r last:border-r-0 border-gray-500">
          {/* Row layout for small screens, stacked layout for larger screens */}
          <div className="flex sm:flex-col flex-row items-center justify-between gap-4 sm:gap-2">
            {/* Title */}
            <h3 className="text-sm font-semibold">Existing Users</h3>

            {/* Number */}
            <p className="text-3xl font-bold">{data?.existingUsers}</p>

            {/* Change with Arrow */}
            {/* <div
              className={`text-sm font-medium flex items-center ${
                stat.increase ? "text-green-500" : "text-red-500"
              }`}
            >
              <span className="mr-1">{stat.change}</span>
              <span
                className={`transform ${
                  stat.increase ? "rotate-0" : "rotate-180"
                }`}
              >
                {stat.increase ? "▲" : "▼"}
              </span>
            </div> */}
          </div>
        </div>
        <div className="w-full sm:w-1/4 p-2 border-b sm:border-b-0 sm:border-r last:border-r-0 border-gray-500">
          {/* Row layout for small screens, stacked layout for larger screens */}
          <div className="flex sm:flex-col flex-row items-center justify-between gap-4 sm:gap-2">
            {/* Title */}
            <h3 className="text-sm font-semibold">New Users</h3>

            {/* Number */}
            <p className="text-3xl font-bold">{data?.last7DaysUsers}</p>

            {/* Change with Arrow */}
            {/* <div
              className={`text-sm font-medium flex items-center ${
                stat.increase ? "text-green-500" : "text-red-500"
              }`}
            >
              <span className="mr-1">{stat.change}</span>
              <span
                className={`transform ${
                  stat.increase ? "rotate-0" : "rotate-180"
                }`}
              >
                {stat.increase ? "▲" : "▼"}
              </span>
            </div> */}
          </div>
        </div>
        <div className="w-full sm:w-1/4 p-2 border-b sm:border-b-0 sm:border-r last:border-r-0 border-gray-500">
          {/* Row layout for small screens, stacked layout for larger screens */}
          <div className="flex sm:flex-col flex-row items-center justify-between gap-4 sm:gap-2">
            {/* Title */}
            <h3 className="text-sm font-semibold">Total Users</h3>

            {/* Number */}
            <p className="text-3xl font-bold">{data?.totalUsers}</p>

            {/* Change with Arrow */}
            {/* <div
              className={`text-sm font-medium flex items-center ${
                stat.increase ? "text-green-500" : "text-red-500"
              }`}
            >
              <span className="mr-1">{stat.change}</span>
              <span
                className={`transform ${
                  stat.increase ? "rotate-0" : "rotate-180"
                }`}
              >
                {stat.increase ? "▲" : "▼"}
              </span>
            </div> */}
          </div>
        </div>
        <div className="w-full sm:w-1/4 p-2 border-b sm:border-b-0 sm:border-r last:border-r-0 border-gray-500">
          {/* Row layout for small screens, stacked layout for larger screens */}
          <div className="flex sm:flex-col flex-row items-center justify-between gap-4 sm:gap-2">
            {/* Title */}
            <h3 className="text-sm font-semibold">Total Revenue</h3>

            {/* Number */}
            <p className="text-3xl font-bold">${data?.totalRevenue}</p>

            {/* Change with Arrow */}
            {/* <div
              className={`text-sm font-medium flex items-center ${
                stat.increase ? "text-green-500" : "text-red-500"
              }`}
            >
              <span className="mr-1">{stat.change}</span>
              <span
                className={`transform ${
                  stat.increase ? "rotate-0" : "rotate-180"
                }`}
              >
                {stat.increase ? "▲" : "▼"}
              </span>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CircularProgressBar = ({ progress }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex items-center justify-center">
      <svg
        className="w-full max-w-[120px] h-auto"
        width="120"
        height="120"
        viewBox="0 0 120 120"
      >
        <circle
          className="text-gray-200"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          className="text-green-500"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
          style={{
            transition: "stroke-dashoffset 0.5s ease",
          }}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="text-xl font-bold fill-current text-white"
        >
          {progress}%
        </text>
      </svg>
    </div>
  );
};

// Map data URL
const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2.0.0/countries-50m.json";

// Custom data for highlighted countries with colors and labels
const mapData = [
  { id: "USA", color: "#4a90e2", label: "United States", value: "29.051" },
  { id: "EUR", color: "#f5a623", label: "Europe", value: "18.041" },
  { id: "AUS", color: "#4a4e5a", label: "Australia", value: "10.430" },
  { id: "IND", color: "#f8c100", label: "India", value: "5.420" },
];

export const MapChart = ({ mapData }) => {
  return (
    <div className="p-6 bg-custom-purple rounded-lg w-full h-full">
      <div className="flex-1">
        <h2 className="text-white font-bold mb-4">Customer Demographics</h2>
        <ComposableMap
          projectionConfig={{ scale: 150 }}
          width={800}
          height={400}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies?.map((geo) => {
                const countryData = mapData?.find(
                  (d) => geo.properties.ISO_A3 === d.id
                );
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={countryData ? countryData.color : "#D6D6DA"}
                    stroke="#FFFFFF"
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>
      <div className="flex-1 sm:text-base text-xs mt-5 text-white">
        {mapData?.map((item) => (
          <div key={item?.id} className="flex items-center my-2">
            <span
              className="w-4 h-4 mr-2"
              style={{
                backgroundColor: item?.color,
                display: "inline-block",
                borderRadius: "50%",
              }}
            ></span>
            <span>
              {item?.country}: <strong>{item?.totalOrders}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CustomerTable = ({ customers }) => {
  // const customers = [
  //   { initials: "A", name: "Lee Henry", orders: 52, spent: "$969.37" },
  //   { initials: "M", name: "Myrtie McBride", orders: 43, spent: "$909.54" },
  //   { initials: "T", name: "Tommy Walker", orders: 41, spent: "$728.90" },
  //   { initials: "L", name: "Lela Cannon", orders: 38, spent: "$679.42" },
  //   { initials: "J", name: "Jimmy Cook", orders: 34, spent: "$549.71" },
  // ];

  return (
    <div className="w-full max-w-screen-md mx-auto">
      <div className="overflow-x-auto">
        <table className="min-w-full text-white rounded-lg">
          <thead>
            <tr className="border-b text-left">
              <th className="px-4 py-2 font-semibold text-left w-1/2">Name</th>
              <th className="px-4 py-2 font-semibold text-left w-1/2">Email</th>
              <th className="px-4 py-2 font-semibold text-center w-1/4">
                Orders
              </th>
              <th className="px-4 py-2 font-semibold text-right w-1/4">
                Spent
              </th>
            </tr>
          </thead>
          <tbody>
            {customers?.map((customer, index) => (
              <tr key={index} className="border-b border-gray-300">
                <td className="py-5 flex items-center space-x-3">
                  <div className="w-10 h-10 overflow-hidden rounded-full">
                    <img
                      src={customer?.images?.[0]?.url}
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  </div>
                  <span>{customer?.name}</span>
                </td>
                <td className="px-4 py-3 text-center w-1/4">
                  {customer?.email}
                </td>
                <td className="px-4 py-3 text-center w-1/4">
                  {customer?.orderCount}
                </td>
                <td className="px-4 py-3 text-right w-1/4">
                  {customer.totalSpend}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ProductTable = ({ products }) => {
  // const products = [
  //   {
  //     name: "Men White T-Shirt",
  //     clicks: "12,040",
  //     unitsSold: 195,
  //     imageUrl: "",
  //   },
  //   {
  //     name: "Women White T-Shirt",
  //     clicks: "11,234",
  //     unitsSold: 146,
  //     imageUrl: "",
  //   },
  //   {
  //     name: "Women Striped T-Shirt",
  //     clicks: "10,054",
  //     unitsSold: 122,
  //     imageUrl: "",
  //   },
  //   { name: "Men Grey Hoodie", clicks: "8,405", unitsSold: 110, imageUrl: "" },
  //   { name: "Women Red T-Shirt", clicks: "5,600", unitsSold: 87, imageUrl: "" },
  // ];

  return (
    <div className="w-full max-w-screen-md mx-auto">
      <div className="overflow-x-auto">
        <table className="min-w-full text-white rounded-lg">
          <thead>
            <tr className="border-b text-left">
              <th className="px-4 py-2 font-semibold text-left">Name</th>
              <th className="px-4 py-2 font-semibold text-center">Name</th>
              <th className="px-4 py-2 font-semibold text-center">Price</th>
              <th className="px-4 py-2 font-semibold text-right">Units Sold</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => (
              <tr key={index} className="border-b border-gray-300">
                <td className="p-2 flex items-center">
                  <div className="w-12 h-12 overflow-hidden">
                    <img
                      src={product?.images?.[0]?.url}
                      className="object-contain w-full h-full mr-2"
                      alt={product?.name}
                    />
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span>{product?.name}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span>{product?.price}</span>
                </td>
                <td className="px-4 py-3 text-right">{product?.unitsSold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
