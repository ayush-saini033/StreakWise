"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Circle, Flame, TrendingUp, Plus } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useHabitStore } from "@/store/useHabitStore";
import { useUserStore } from "@/store/useUserStore";

const Dashboard = () => {
  const router = useRouter();
  const user = useUserStore((state) => state.getUser());
  console.log(user)
  const setHabit = useHabitStore((state) => state.setHabit);
  const [habits, setHabits] = useState([
    {
      _id: "1",
      name: "Morning Meditation",
      category: "Wellness",
      frequency: "daily",
      streak: 7,
      completedToday: false,
      color: "from-blue-500 to-cyan-500",
      icon: "🧘‍♂️",
      description: "Start the day with a calm and focused mind.",
      time: "07:00",
      createdAt: "2025-09-10T08:00:00.000Z",
    },
    {
      _id: "2",
      name: "Read 30 Minutes",
      category: "Learning",
      frequency: "daily",
      streak: 12,
      completedToday: true,
      color: "from-green-500 to-emerald-500",
      icon: "📚",
      description: "Read any book for at least 30 minutes.",
      time: "20:00",
      createdAt: "2025-09-08T19:30:00.000Z",
    },
    {
      _id: "3",
      name: "Exercise",
      category: "Fitness",
      frequency: "daily",
      streak: 5,
      completedToday: false,
      color: "from-orange-500 to-red-500",
      icon: "🏃‍♂️",
      description: "Do at least 30 minutes of physical activity.",
      time: "18:30",
      createdAt: "2025-09-12T17:45:00.000Z",
    },
    {
      _id: "4",
      name: "Drink 8 Glasses of Water",
      category: "Health",
      frequency: "daily",
      streak: 15,
      completedToday: true,
      color: "from-cyan-500 to-blue-500",
      icon: "💧",
      description: "Stay hydrated by drinking 8 glasses of water.",
      time: "Throughout the day",
      createdAt: "2025-09-01T09:15:00.000Z",
    },
  ]);

  const fetchedAllHabits = async () => {
    try {
      const res = await axios.get(`/api/fetch-all-habits`);
      if (res.data.success) {
        setHabits(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchedAllHabits();
  }, []);

  const toggleHabit = async (habitId: string) => {
    const updatedHabits = habits.map((habit) =>
      habit._id === habitId
        ? {
            ...habit,
            completedToday: !habit.completedToday,
            streak: !habit.completedToday
              ? habit.streak + 1
              : Math.max(0, habit.streak - 1),
          }
        : habit
    );
    setHabits(updatedHabits);

    try {
      if (!habits.find((h) => h._id === habitId)?.completedToday) {
        await axios.post("/api/habit-checkin/add", {
          habitId,
          userId: user?._id,
          date: new Date(),
        });
      } else {
        await axios.delete("/api/habit-checkin/remove", {
          data: { habitId, userId: user?._id },
        });

      }
    } catch (err) {
      console.error("Check-in error:", err);
    }
  };

  const completedToday = habits.filter((habit) => habit.completedToday).length;
  // const totalStreak = habits.reduce((sum, habit) => sum + habit.streak, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto p-4 pb-20 md:pb-4"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Good morning, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-purple-200">
          Let&apos;s build some great habits today!
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm">Completed Today</p>
              <p className="text-3xl font-bold text-white">
                {completedToday}/{habits.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm">Total Streak</p>
              {/* <p className="text-3xl font-bold text-white">{totalStreak}</p> */}
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <Flame className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm">This Week</p>
              <p className="text-3xl font-bold text-white">85%</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Habits Section */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Your Habits</h2>
          <Link href="/add-habit">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Add Habit</span>
            </motion.button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence>
            {habits.map((habit) => (
              <motion.div
                key={habit._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -2 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 cursor-pointer"
              >
                {/* Top Section: Icon, Name, Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${habit.color} rounded-full flex items-center justify-center text-xl`}
                    >
                      {habit.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{habit.name}</h3>
                      <p className="text-purple-200 text-sm capitalize">
                        {habit.category}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-white"
                    onClick={() => toggleHabit(habit._id)}
                  >
                    {habit.completedToday ? (
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    ) : (
                      <Circle className="w-8 h-8 text-purple-300 hover:text-green-400" />
                    )}
                  </motion.div>
                </div>

                {/* Middle Section: Streak and Frequency */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="text-white font-medium">
                      {habit.streak} day streak
                    </span>
                  </div>
                  <span className="text-purple-200 text-sm capitalize">
                    {habit.frequency}
                  </span>
                </div>

                {/* New Section: Description, Time, Created At */}
                <div className="text-sm text-purple-200 space-y-1 mt-2">
                  {habit.description && (
                    <p>
                      <span className="font-medium text-white">
                        Description:
                      </span>{" "}
                      {habit.description}
                    </p>
                  )}
                  {habit.time && (
                    <p>
                      <span className="font-medium text-white">Time:</span>{" "}
                      {habit.time}
                    </p>
                  )}
                  {habit.createdAt && (
                    <p>
                      <span className="font-medium text-white">Created:</span>{" "}
                      {new Date(habit.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {/* Bottom Section: Completed Today Message */}
                {habit.completedToday && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-green-400 text-sm font-medium"
                  >
                    ✓ Completed today!
                  </motion.div>
                )}
                <button
                  onClick={() => {
                    setHabit({
                      ...habit,
                      frequency: habit.frequency as
                        | "daily"
                        | "weekly"
                        | "monthly",
                      createdAt: new Date(habit.createdAt),
                    });
                    router.push(`/habit/${habit._id}`);
                  }}
                  className="flex items-center justify-center mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium cursor-pointer w-full"
                >
                  Habit Analytics
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
