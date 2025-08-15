"use client";
import React, { useLayoutEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Supplier from "./Supplier";

const page = () => {
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const router = useRouter();

  useLayoutEffect(() => {
    if (isLoggedIn) {
      router.push('/');
    }
  }, [isLoggedIn, router]);
  return <Supplier />;
};

export default page;
