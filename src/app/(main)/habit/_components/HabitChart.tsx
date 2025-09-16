import React from "react";
import { motion } from "framer-motion";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { HabitStats } from "@/types/habit";

interface HabitChartProps {
  stats: HabitStats;
}

const HabitChart: React.FC<HabitChartProps> = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-black/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Progress Overview</h3>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          <span className="text-sm text-gray-400">Monthly Completions</span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={stats.monthlyProgress}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              strokeOpacity={0.4}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(30, 41, 59, 0.95)",
                border: "none",
                borderRadius: "12px",
                boxShadow:
                  "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
                backdropFilter: "blur(10px)",
                color: "white",
              }}
              labelStyle={{ color: "#E2E8F0", fontWeight: 600 }}
              itemStyle={{ color: "#60A5FA" }}
            />
            <Area
              type="monotone"
              dataKey="completions"
              stroke="url(#colorGradient)"
              strokeWidth={3}
              fill="url(#colorGradient)"
              dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
              activeDot={{
                r: 6,
                stroke: "#3B82F6",
                strokeWidth: 2,
                fill: "#000",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Additional Insights */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 pt-6 border-t border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-400">
            {Math.max(...stats.monthlyProgress.map((m) => m.completions))}
          </p>
          <p className="text-sm text-gray-400">Best Month</p>
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold text-blue-400">
            {Math.round(
              stats.monthlyProgress.reduce((acc, m) => acc + m.completions, 0) /
                stats.monthlyProgress.length
            )}
          </p>
          <p className="text-sm text-gray-400">Avg/Month</p>
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold text-purple-400">
            {stats.monthlyProgress.reduce((acc, m) => acc + m.completions, 0)}
          </p>
          <p className="text-sm text-gray-400">Total</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HabitChart;
