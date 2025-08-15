"use client";
import React, { useState, useEffect } from "react";
import Images from "@/assets/Requirements/Requirements";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Image from "next/image";
import {
  CircularProgressBar,
  CustomerTable,
  MapChart,
  ProductTable,
  StatsCard,
} from "@/components/admin-dashboard/charts/charts";
import {
  ResponsiveBarChart,
  ResponsiveAreaChart,
} from "@/components/admin-dashboard/charts/charts";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useDispatch, useSelector } from "react-redux";
import { fetchReportData } from "@/store/slices/reportSlice";

const Report = () => {
  const reportData = useSelector((state) => state.report.reportData);
  console.log(reportData, "reportData from report page");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState("7d");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchReportData({ range, setLoading }));
  }, []);

  useEffect(() => {
    dispatch(fetchReportData({ range, setLoading }));
  }, [range]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const salesGoal = 200000;

  return (
    <div className="w-full">
      <Navbar toggleSidebar={toggleSidebar} />
      {loading && (
        <div className="fixed bg-black/50 top-0 right-0 h-screen w-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Reports</h1>
            <button className="flex gap-2 items-center w-28 h-10 text-white bg-blue-600 rounded-md p-2">
              <Image
                src={Images.Download}
                alt="BlueSettings"
                className="w-6 h-6"
              />
              <p className="font-medium">Export</p>
            </button>
          </div>
          <div className="bg-custom-purple text-white rounded-md w-full">
            <div className="flex flex-col h-full gap-5">
              <div className="sm:p-7 p-5 ">
                <div className="flex sm:flex-row gap-3 flex-col justify-between">
                  <div className="flex flex-col gap-3">
                    <h1 className="text-lg font-semibold">Customer Growth</h1>
                    <div className="flex gap-5 items-center">
                      <div className="flex gap-2 items-center">
                        <div className="w-[12px] h-[12px] bg-gray-300 rounded-sm"></div>
                        <p className="text-gray-300">Returning customers</p>
                      </div>
                      <div className="flex gap-2 items-center">
                        <div className="w-[12px] h-[12px] bg-blue-500 rounded-sm"></div>
                        <p className="text-gray-300">New customers</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[30px] text-gray-300">
                    <select
                      className="text-white p-1 outline-none sm:block hidden rounded-md font-medium cursor-pointer"
                      value={range}
                      onChange={(e) => setRange(e.target.value)}
                    >
                      <option value="12h" className="text-black">
                        Last 12 Hours
                      </option>
                      <option value="1d" className="text-black">
                        Last 1 Day
                      </option>
                      <option value="7d" className="text-black">
                        Last 7 Days
                      </option>
                      <option value="15d" className="text-black">
                        Last 15 Days
                      </option>
                      <option value="1m" className="text-black">
                        Last 1 Month
                      </option>
                      <option value="6m" className="text-black">
                        Last 6 Months
                      </option>
                      <option value="1y" className="text-black">
                        Last 1 Year
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="w-full h-full">
                <ResponsiveBarChart graphData={reportData?.graphData} />
              </div>
            </div>
          </div>
          <StatsCard data={reportData?.statsData} />
          <div className="flex Mobile-lg:flex-row gap-10 w-full">
            <div className="Mobile-lg:w-1/2 w-full flex flex-col gap-5 bg-custom-purple p-5 rounded-md text-white">
              <h1 className="font-semibold ">Sales</h1>
              {/* <CircularProgressBar progress={75} /> */}
              <ResponsiveAreaChart graphData={reportData?.monthlySalesGraph} />
              <div className="flex  justify-between">
                <div className="text-gray-300">Sold for:</div>
                <p className="font-semibold">${reportData?.monthlyTotalSales}</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Month goal:</div>
                <p className="font-semibold">${salesGoal}</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Left:</div>
                <p className="font-semibold">${salesGoal - reportData?.monthlyTotalSales}</p>
              </div>
            </div>
            {/* <div className="Mobile-lg:w-1/2 w-full flex flex-col gap-5 bg-custom-purple p-5 rounded-md text-white">
              <h1 className="font-semibold ">Sales Goal</h1>
              <ResponsiveAreaChart />
              <div className="flex  justify-between">
                <div className="text-gray-300">Sold for:</div>
                <p className="font-semibold">$15.000</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Month goal:</div>
                <p className="font-semibold">$20.000</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Left:</div>
                <p className="font-semibold">$5.000</p>
              </div>
            </div> */}
            {/* <div className="md:w-[25%] Mobile-lg:w-1/2 w-full flex flex-col gap-5 bg-custom-purple p-5 rounded-md text-white">
              <h1 className="font-semibold">Conversion Rate</h1>
              <CircularProgressBar progress={25} />
              <div className="flex justify-between">
                <div className="text-gray-300">Cart:</div>
                <p className="font-semibold">35%</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Checkout:</div>
                <p className="font-semibold">29%</p>
              </div>
              <div className="flex justify-between">
                <div className="text-gray-300">Purchase:</div>
                <p className="font-semibold">25%</p>
              </div>
            </div> */}
            <div className="w-full md:flex flex-col hidden gap-5 bg-custom-purple rounded-md text-white">
              <h1 className="text-lg pt-6 px-5 font-semibold">
                Average Order Value
              </h1>
              {/* <div className="flex px-5  gap-5">
                <div className="flex gap-2">
                  <p className="text-gray-300">This Month</p>
                  <p className="font-semibold">$48.90</p>
                </div>
                <div className="flex gap-2">
                  <p className="text-gray-300">Previous Month</p>
                  <p className="font-semibold">$48.90</p>
                </div>
              </div> */}
              <div className="w-full pr-2 h-full px-5">
                <div style={{ width: "100%", height: "100%" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={reportData?.averageOrderValueGraph}
                      margin={{ top: 10, right: 15, left: -15, bottom: 10 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        horizontal={true}
                        vertical={false}
                      />{" "}
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#ffffff" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#ffffff" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#333",
                          border: "none",
                        }}
                        labelStyle={{ color: "#fff" }}
                        itemStyle={{ color: "#fff" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="averageOrderValue"
                        stroke="#4A90E2"
                        dot={{ fill: "#ffffff", r: 4 }}
                        strokeWidth={2}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
          <div className="text-white flex gap-5 rounded-md w-full">
            <div className="w-full">
              <MapChart mapData={reportData?.topCountries} />
            </div>
            {/* <div className="md:flex hidden flex-col w-[25%] gap-[95px]">
              <div className="bg-custom-purple flex flex-col p-7 h-[320px] gap-10 text-white rounded-md w-full">
                <h1 className="text-lg font-semibold">Visits by Device</h1>
                <div className="flex flex-col gap-5">
                  <div className="flex justify-between">
                    <div className="flex gap-1">
                      <Image src={Images.Mobile} className="w-6 h-6" alt="" />
                      <p>Mobile</p>
                    </div>
                    <p className="font-semibold">62%</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex gap-1">
                      <Image src={Images.Laptop} className="w-6 h-6" alt="" />
                      <p>Laptop</p>
                    </div>
                    <p className="font-semibold">20%</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex gap-1">
                      <Image src={Images.Tablet} className="w-6 h-6" alt="" />
                      <p>Tablet</p>
                    </div>
                    <p className="font-semibold">13%</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex gap-1">
                      <Image src={Images.Mobile} className="w-6 h-6" alt="" />
                      <p>Mobile</p>
                    </div>
                    <p className="font-semibold">5%</p>
                  </div>
                </div>
              </div>
              <div className="bg-custom-purple flex flex-col p-7 gap-10 text-white rounded-md w-full">
                <h1 className="text-lg font-semibold">Onile Sessions</h1>
                <div className="flex flex-col gap-1">
                  <div className="flex gap-2 items-center">
                    <h1 className="font-bold text-xl">128</h1>
                    <Image src={Images.Up} className="w-4 h-4" alt="" />
                  </div>
                  <p className="text-gray-300">Active Users</p>
                </div>
              </div>
            </div> */}
          </div>
          <div className="w-full flex lg:flex-row flex-col gap-5 mb-7">
            <div className="bg-custom-purple flex flex-col gap-7 p-7 text-white rounded-md lg:w-1/2 w-full">
              <h1 className="text-lg font-semibold">Top Products</h1>
              <ProductTable products={reportData?.topSellingProducts} />
            </div>
            <div className="bg-custom-purple flex flex-col gap-7 p-7 text-white rounded-md lg:w-1/2 w-full">
              <h1 className="text-lg font-semibold">Top Customers</h1>
              <CustomerTable customers={reportData?.topCustomers} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
