"use client";

import React, { ReactNode, useEffect } from "react";
import Navigation from "../_shared/header";
import { useUserStore } from "@/store/useUserStore";
import { useUser } from "@/hooks/useUser";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useHabitStore } from "@/store/useHabitStore";
import LoadingPage from "../_shared/loading";

const MainLayoutPage = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  async function onLogout () {
    try{
      const res = await axios.post(`/api/logout`)
      if(res.data.success){
        toast.success(res.data.message)
        router.push("/login")
      }
    }catch(error){
      console.log(error)
    }
  }
 const setUser = useUserStore((state) => state.setUser);
 const { user, loading } = useUser();
 const setHabit = useHabitStore((state) => state.setHabit);

  const fetchedAllHabits = async () => {
    try {
      const res = await axios.get(`/api/fetch-all-habits`);
      if (res.data.success) {
        setHabit(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
   if (user) {
     setUser(user);
   }
   fetchedAllHabits();
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [user, setUser]);

 if (loading) return <LoadingPage/>;

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation
        user={user}
        onLogout={onLogout}
      />
      <main className="mt-14">{children}</main>
    </div>
  );
};

export default MainLayoutPage;
