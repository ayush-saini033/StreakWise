import React from "react";
import { motion } from "framer-motion";
import { Clock, Calendar, Tag } from "lucide-react";
import { useHabitStore } from "@/store/useHabitStore";



const HabitHeader = () => {
    const habit = useHabitStore((state) => state.getHabit());
 const formatDate = (date: Date | string) => {
   return new Intl.DateTimeFormat("en-US", {
     year: "numeric",
     month: "long",
     day: "numeric",
   }).format(new Date(date)); // ✅ Converts string or Date safely
 };

  if (!habit) {
    return <div>Loading habit...</div>;
  }


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900 rounded-2xl p-8 shadow-xl border border-gray-700"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg text-white"
          >
            {habit.icon || "🎯"}
          </motion.div>

          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{habit.name}</h1>
            {habit.description && (
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                {habit.description}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-800 text-white rounded-full"
        >
          <Tag className="w-4 h-4" />
          <span className="font-medium">{habit.category}</span>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-800 text-white rounded-full"
        >
          <Calendar className="w-4 h-4" />
          <span className="font-medium capitalize">{habit.frequency}</span>
        </motion.div>

        {habit.time && (
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 bg-purple-800 text-white rounded-full"
          >
            <Clock className="w-4 h-4" />
            <span className="font-medium">{habit.time}</span>
          </motion.div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700">
        <p className="text-sm text-gray-400">
          Created on {formatDate(habit.createdAt)}
        </p>
      </div>
    </motion.div>
  );
};

export default HabitHeader;
