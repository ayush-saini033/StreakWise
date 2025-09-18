"use client";

import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from "react";

const AuthLayoutPage = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useUser();
  const router = useRouter();

  // Redirect authenticated users safely inside useEffect
  useEffect(() => {
    if (user && !loading) {
      router.replace("/"); // replace prevents back navigation loop
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <span className="animate-pulse text-lg font-semibold">Loading...</span>
      </div>
    );
  }

  // Prevent flicker: don't render children if user exists
  if (user) return null;

  return <>{children}</>;
};

export default AuthLayoutPage;
