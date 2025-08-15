"use client";
import React, { use } from "react";
import Image from "next/image";
import Images from "@/assets/Requirements/Requirements";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import CardWithChart from "@/components/admin-dashboard/charts/charts";
import {
  OrdersOverTime,
  CardWithChart2,
} from "@/components/admin-dashboard/charts/charts";
import { BarChartComponent } from "@/components/admin-dashboard/charts/charts";
import TableComponent from "@/components/admin-dashboard/TableComponents/TableComponents";
import { ProductTableComponent } from "@/components/admin-dashboard/TableComponents/TableComponents";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "@/store/slices/dashboardSlice";

function WebDashboard() {
  const data = useSelector((state) => state.dashboard.dashboardData);
  const user = useSelector((state) => state.user.user);
  console.log("Dashboard Data:", data);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState("7d");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDashboardData({ range, setLoading }));
  }, []);

  useEffect(() => {
    dispatch(fetchDashboardData({ range, setLoading }));
  }, [range]);

  // Function to toggle sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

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
      <div className="flex gap-9">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Dashboard</h1>
            {/* <button className="flex gap-2 items-center w-28 h-10 bg-white text-blue-600 rounded-md p-2">
              <Image
                src={Images.BlueSettings}
                alt="BlueSettings"
                className="w-6 h-6"
              />
              <p className="font-medium">Manage</p>
            </button> */}
          </div>
          <div className="flex gap-3 items-center px-4 bg-custom-purple h-[150px] w-full justify-center rounded-md text-Black">
            <CardWithChart
              title="Total Revenue"
              value="$10.54"
              change={22.4}
              showGraph={false}
              icon={Images.Dollar}
              data={`$${data?.totalRevenue}` || 0}
            />
            <CardWithChart
              title="Orders"
              value="1,056"
              change={19.34}
              showGraph={false}
              icon={Images.Cart}
              data={data?.totalOrders || 0}
            />
            <CardWithChart2
              title="Products"
              value="5,420"
              change={-10.21}
              showGraph={true}
              color="#FFC700"
              hidden={true}
              data={data?.totalProducts || 0}
            />
            {user?.role === "ADMIN" && (
              <>
                <CardWithChart2
                  title="New Users"
                  value="1,650"
                  change={15.95}
                  showGraph={true}
                  color="#1FD286"
                  hidden={true}
                  data={data?.last7daysUsers || 0}
                />
                <CardWithChart2
                  title="Existing Users"
                  value="9,853"
                  change={22.45}
                  showGraph={true}
                  color="#1E5EFF"
                  hidden={true}
                  data={data?.totalUsers || 0}
                />
              </>
            )}
          </div>

          <div className="md:hidden sm:w-full h-[150px] bg-custom-purple flex items-center justify-center p-5 gap-4 mt-5 rounded-md">
            <CardWithChart2
              title="New Users"
              value="1,650"
              change={15.95}
              showGraph={true}
              color="#1FD286"
              data={data?.last7daysUsers || 0}
            />
            <CardWithChart2
              title="Existing Users"
              value="9,853"
              change={22.45}
              showGraph={true}
              color="#1E5EFF"
              data={data?.totalUsers || 0}
            />
          </div>

          <div className="flex w-full gap-8 mt-6 flex-col xl:flex-row">
            <div className="flex flex-col items-center justify-center text-white h-[496px] bg-custom-purple rounded-md p-3 2K-devive:w-[73%] 2xl:w-[72%] xl:w-[70%] w-[100%] shrink-0">
              <div className="w-full h-[199px] p-4">
                <div className="flex justify-between">
                  <h1 className="text-lg font-semibold">Orders Over Time</h1>
                  <div className="flex flex-col gap-5">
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
                    {/* <div className="sm:flex hidden items-center gap-2">
                      <div className="md:w-[12px] md:h-[12px] sm:w-[15px] sm:h-[12px] mt-[6px] bg-white rounded-sm"></div>
                      <p>May 21</p>
                      <div className="md:w-[12px] md:h-[12px] sm:w-[15px] sm:h-[12px] mt-[6px] bg-blue-500 rounded-sm"></div>
                      <p>May 22</p>
                    </div> */}
                  </div>
                </div>
                {/* <div className="flex items-center mt-10 sm:mt-0 gap-9">
                  <div className="flex flex-col">
                    <h1 className="text-3xl font-semibold w-full">645</h1>
                    <p className="mt-1">Orders on May 22</p>
                  </div>
                  <div className="flex flex-col">
                    <h1 className="text-3xl font-semibold w-full">472</h1>
                    <p className="mt-1">Orders on May 21</p>
                  </div>
                </div> */}
              </div>
              <div className="mx-auto mb-2 w-full">
                <OrdersOverTime
                  graphData={
                    data?.ordersPerDayGraph ? data?.ordersPerDayGraph : []
                  }
                />
              </div>
            </div>
            <div className="h-[496px] 2K-devive:w-1/4 xl:w-[25%] bg-custom-purple rounded-md text-white p-7">
              <div className="h-[230px]">
                <h1 className="xl:text-xl font-semibold lg:text-3xl lg:text-center xl:text-start">
                  Last 7 Days Sales
                </h1>
                <div className="flex sm:flex-row xl:flex-col sm:justify-around xl:justify-normal lg:mt-10 xl:mt-0 sm:gap-0 gap-16">
                  {/* <div className="flex flex-col">
                    <h1 className="text-3xl font-semibold w-full mt-7">
                      1,259
                    </h1>
                    <p className="mt-1">Items Sold</p>
                  </div> */}

                  <div className="flex flex-col">
                    <h1 className="text-3xl font-semibold w-full mt-7">
                      ${data?.last7DaysSales}
                    </h1>
                    <p className="mt-1 sm:text-center xl:text-start">Revenue</p>
                  </div>
                </div>
                <div className="border-[1px] border-white mt-8"></div>
              </div>
              <div className="h-[250px]">
                <BarChartComponent graphData={data?.salesPerDayGraph} />
              </div>
            </div>
          </div>
          <div className="flex xl:gap-8 flex-col w-full 2xl:flex-row">
            <div className="2xl:w-1/2  bg-custom-purple mt-5 mb-5 rounded-md p-6 text-white">
              <h1 className="text-xl font-medium">Recent Orders</h1>
              <div className=" mt-4 rounded-md">
                <TableComponent data={data?.recentOrders} />
              </div>
            </div>
            <div className="sm:h-[459px] md:h-[500px] 2xl:w-1/2 w-full bg-custom-purple 2xl:mt-5 xl:mt-[-20px] mb-5 rounded-md p-6 text-white">
              <h1 className="text-xl font-medium">
                Top Products by Units Sold
              </h1>
              <div className=" mt-4 rounded-md">
                <ProductTableComponent products={data?.topSellingProducts} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebDashboard;
