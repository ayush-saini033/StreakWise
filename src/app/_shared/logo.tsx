import React from "react";
import { Architects_Daughter } from "next/font/google";
import { usePathname } from "next/navigation";

const architectsDaughter = Architects_Daughter({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const LogoHeading = () => {
  const pathname = usePathname();

  const isAuthPage = pathname.includes("login") || pathname.includes("signup");

  return (
    <h1
      className={`text-3xl xl:text-4xl cursor-pointer transition-all duration-500 font-extrabold tracking-wide ${
        architectsDaughter.className
      } 
    ${
      isAuthPage
        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text"
        : "text-white hover:text-blue-400"
    } hover:scale-110 drop-shadow-md`}
    >
      Streak<span className="text-blue-500">Wise</span>
    </h1>
  );
};

export default LogoHeading;
