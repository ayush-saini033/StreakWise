import React from "react";
import { motion } from "framer-motion";
import { Calendar, MessageSquare, Clock } from "lucide-react";
import { HabitCompletion } from "@/types/habit";

interface CompletionLogsProps {
  completions: HabitCompletion[];
}

const CompletionLogs: React.FC<CompletionLogsProps> = ({ completions }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-black/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Completions</h3>
        <span className="text-sm text-gray-400">
          {completions.length} entries
        </span>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
        {completions.map((completion, index) => (
          <motion.div
            key={completion.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700 hover:border-emerald-500 transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white shadow-lg"
                >
                  ✓
                </motion.div>

                <div>
                  <div className="flex items-center gap-2 text-white">
                    <Calendar className="w-4 h-4 text-white" />
                    <span className="font-medium">
                      {formatDate(completion.completedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 mt-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-sm">
                      {formatTime(completion.completedAt)}
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1 bg-emerald-700/20 text-emerald-400 text-xs font-medium rounded-full"
              >
                Completed
              </motion.div>
            </div>

            {completion.notes && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-start gap-2 text-gray-300 bg-gray-800 rounded-lg p-3 mt-3"
              >
                <MessageSquare className="w-4 h-4 mt-0.5 text-gray-500" />
                <p className="text-sm italic leading-relaxed">
                  {completion.notes}
                </p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {completions.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400">No completions yet</p>
          <p className="text-sm text-gray-500 mt-1">
            Start completing this habit to see your progress!
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CompletionLogs;
