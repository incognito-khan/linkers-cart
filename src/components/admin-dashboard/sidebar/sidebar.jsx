"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Images from "@/assets/Requirements/Requirements";
import { useRouter } from "next/navigation";
import { Truck, Store } from "lucide-react";
import { useSelector } from "react-redux";

const links = [
  {
    href: "/admin-dashboard",
    icon: Images.Home,
    label: "Dashboard",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  {
    href: "/admin-dashboard/orders",
    icon: Images.List,
    label: "Orders",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  {
    href: "/admin-dashboard/products",
    icon: Images.Tag,
    label: "Product",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  {
    href: "/admin-dashboard/categories",
    icon: Images.Folder,
    label: "Categories",
    roles: ["ADMIN", "SUPPLIER", "FACTORY"],
  },
  {
    href: "/admin-dashboard/customers",
    icon: Images.Users,
    label: "Customers",
    roles: ["ADMIN"],
  },
  {
    href: "/admin-dashboard/reports",
    icon: Images.acheive,
    label: "Reports",
    roles: ["ADMIN"],
  },
  {
    href: "/admin-dashboard/coupons",
    icon: Images.List,
    label: "Coupons",
    roles: ["ADMIN"],
  },
  {
    href: "/admin-dashboard/shipments",
    icon: <Truck />,
    label: "Shipments",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  {
    href: "/admin-dashboard/sell-to-store",
    icon: <Store />,
    label: "Sell To Store",
    roles: ["FACTORY", "WHOLESELLER"],
  },
  // { href: "/admin-dashboard/inbox", icon: Images.chat, label: "Inbox" },
  // {
  //   href: "/admin-dashboard/knowlege-base",
  //   icon: Images.Question,
  //   label: "Knowlege Base",
  // },
  // {
  //   href: "/admin-dashboard/products-update",
  //   icon: Images.Ribbon,
  //   label: "Products Updates",
  // },
  {
    href: "/admin-dashboard/personal-profile-settings",
    icon: Images.User,
    label: "Personal Settings",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  {
    href: "/admin-dashboard/global-settings",
    icon: Images.setting,
    label: "Global Settings",
    roles: ["ADMIN", "SUPPLIER", "FACTORY", "WHOLESELLER"],
  },
  // {
  //   href: "/admin-dashboard/categories-description",
  //   icon: "",
  //   label: "Add Category",
  // },
  // { href: "/admin-dashboard/login", icon: "", label: "Login" },
  // {
  //   href: "/admin-dashboard/login-wholeseller",
  //   icon: "",
  //   label: "Login As Wholseller",
  // },
  // {
  //   href: "/admin-dashboard/login-supplier",
  //   icon: "",
  //   label: "Login As Supplier",
  // },
  // {
  //   href: "/admin-dashboard/login-factory",
  //   icon: "",
  //   label: "Login As Factory",
  // },
  // {
  //   href: "/admin-dashboard/customer-information",
  //   icon: "",
  //   label: "Customer Information",
  // },
  // {
  //   href: "/admin-dashboard/customer-information-detail",
  //   icon: "",
  //   label: "Customer Information Detail",
  // },
  // { href: "/admin-dashboard/add-shipment", icon: "", label: "Add Shipment" },
  // { href: "/admin-dashboard/show-shipment", icon: "", label: "Show Shipment" },
  // { href: "/admin-dashboard/add-coupons", icon: "", label: "Add Coupons" },
];

const Sidebar = ({ sidebarOpen }) => {
  const user = useSelector((state) => state.user.user);
  const router = useRouter();
  const pathname = usePathname();
  console.log(pathname);

  const filteredLinks = links.filter((link) => link.roles.includes(user?.role));

  return (
    <div
      className={`bg-custom-purple w-[250px] z-50 border-t-2 transition-transform transform min-h-screen ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
    >
      <div className="flex flex-col gap-2 text-white my-5 mx-3">
        {filteredLinks.map(({ href, icon, label }) => {
          const isActive = pathname === href;
          return (
            <div
              key={href}
              className="w-56 rounded-md p-3 hover:cursor-pointer duration-100"
            >
              <div
                onClick={() => router.push(href)}
                className={`flex gap-3 p-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-white text-black"
                    : "text-white hover:text-gray-300"
                }`}
              >
                {React.isValidElement(icon) ? (
                  <span className="w-7 h-7">{icon}</span>
                ) : (
                  icon && (
                    <Image
                      src={icon}
                      alt={label}
                      width={28}
                      height={28}
                      className={`w-7 h-7 duration-100 ${
                        isActive ? "brightness-100 invert" : ""
                      }`}
                    />
                  )
                )}
                <span className="text-lg font-normal">{label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
