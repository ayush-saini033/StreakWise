import React from "react";
import { motion } from "framer-motion";
import { Target, TrendingUp, Flame, Award } from "lucide-react";
import { HabitStats as StatsType } from "@/types/habit";

interface HabitStatsProps {
  stats: StatsType;
}

const HabitStats: React.FC<HabitStatsProps> = ({ stats }) => {
  const statCards = [
    {
      title: "Current Streak",
      value: stats.currentStreak,
      unit: "days",
      icon: Flame,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-900",
      textColor: "text-orange-300",
    },
    {
      title: "Longest Streak",
      value: stats.longestStreak,
      unit: "days",
      icon: Award,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-900",
      textColor: "text-purple-300",
    },
    {
      title: "Total Completions",
      value: stats.totalCompletions,
      unit: "times",
      icon: Target,
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-900",
      textColor: "text-blue-300",
    },
    {
      title: "Success Rate",
      value: stats.completionRate,
      unit: "%",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-900",
      textColor: "text-emerald-300",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700"
    >
      <h3 className="text-lg font-semibold text-white mb-6">Statistics</h3>

      <div className="space-y-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, x: 4 }}
              className={`${stat.bgColor} rounded-xl p-4 border border-gray-700 transition-all duration-200`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.textColor}`}>
                    {stat.value}
                    <span className="text-sm font-normal ml-1 text-gray-400">
                      {stat.unit}
                    </span>
                  </p>
                </div>

                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Weekly Progress */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <h4 className="text-sm font-medium text-gray-300 mb-3">This Week</h4>
        <div className="flex justify-between gap-1">
          {stats.weeklyProgress.map((completed, index) => {
            const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-xs text-gray-400">{days[index]}</span>
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    completed
                      ? "bg-emerald-500 text-white shadow-lg"
                      : "bg-gray-700 text-gray-500"
                  }`}
                >
                  {completed ? "✓" : "○"}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default HabitStats;
