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
      className={`text-3xl font-bold ${architectsDaughter.className} ${
        isAuthPage ? "text-blue-700" : "text-white"
      }`}
    >
      StreakWise
    </h1>
  );
};

export default LogoHeading;
