"use client";

import React, { useEffect } from "react";
import HabitDetailPage from "../_components/HabitDetailPage";
import { useHabitStore } from "@/store/useHabitStore";
import axios from "axios";
import { useParams } from "next/navigation";

const HabitPage = () => {
  const params = useParams();
  const habitId = params?.habitId as string;
  const setHabit = useHabitStore((state) => state.setHabit);

  async function getHabit() {
    try {
      const res = await axios.get(`/api/habit/${habitId}/fetch`);
      setHabit(res.data.data); // or res.data.habit depending on your API response
    } catch (error) {
      console.error("Error fetching habit:", error);
    }
  }

  useEffect(() => {
    if (habitId) {
      getHabit();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [habitId])

  return (
    <div>
      <HabitDetailPage />
    </div>
  );
};

export default HabitPage;
