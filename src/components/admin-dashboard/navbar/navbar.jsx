import React from "react";
import Images from "@/assets/Requirements/Requirements";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";

const Navbar = ({ toggleSidebar }) => {
  const user = useSelector((state) => state.user.user);
  return (
    <nav className="w-full bg-custom-purple text-white h-[68px] flex flex-row justify-between items-center px-7">
      <div className="inline-block">
        <Link href="/">
          <Image src={Images.LinkersCart} alt="logo" />
        </Link>
      </div>

      {/* <div className="flex items-center">
        <Image
          src={Images.search}
          alt="search"
          className="w-5 h-5 mr-3 cursor-pointer hidden lg:block"
        />
        <input
          type="text"
          className="bg-custom-purple p-2 outline-none hidden md:block"
          placeholder="Search..."
        />
      </div> */}

      <div className="inline-flex items-center gap-4">
        {/* <Image
          src={Images.chat}
          alt="chat"
          className="cursor-pointer w-6 h-6 hidden md:block"
        /> */}
        <Image
          src={Images.notifications}
          alt="notifications"
          className="cursor-pointer w-7 h-7 hidden md:block"
        />
        <div className="w-9 h-9 overflow-hidden rounded-full mt-[3px] ml-3">
          <img
            src={user?.images?.[0]?.url}
            alt="avatar"
            className="cursor-pointer w-full h-full sm:block hidden"
          />
        </div>
        <span className="ml-[-6px] sm:block hidden">{user?.name}</span>
        {/* <Image
          src={Images.DropDown}
          alt="dropdown"
          className="cursor-pointer ml-3 hidden md:block"
        /> */}

        <button onClick={toggleSidebar} className="lg:hidden text-white">
          <Image
            src={Images.Three_Bars}
            alt="menu"
            className="w-6 h-6 cursor-pointer brightness-100"
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
