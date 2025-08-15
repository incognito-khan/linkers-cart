'use client';

import React from "react";
import dynamic from "next/dynamic";

const Report = dynamic(() => import("./Report"), { ssr: false });

const page = () => {
  return <Report />;
};

export default page;
