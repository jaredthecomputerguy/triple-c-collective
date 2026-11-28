"use client";

import Image from "next/image";

import snowImg from "@/public/images/christmas/snow.png";

export const Snow = () => {
  return (
    <div className="relative max-w-lg sm:max-w-3xl mx-auto sm:pb-24 md:pb-28">
      <Image
        className="absolute top-0 w-full px-2 pt-2"
        src={snowImg}
        alt="Halloween cobwebs"
      />
    </div>
  );
};
