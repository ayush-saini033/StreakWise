"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Save, Target, Clock } from "lucide-react";
import {useRouter} from "next/navigation"
import Link from "next/link";
import axios from "axios"
const CreateHabit: React.FC = () => {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    frequency: "daily",
    time: "",
    icon: "🎯",
  });

  const categories = [
    { name: "Health", color: "from-green-500 to-emerald-500", icon: "🏥" },
    { name: "Fitness", color: "from-orange-500 to-red-500", icon: "🏃‍♂️" },
    { name: "Learning", color: "from-blue-500 to-cyan-500", icon: "📚" },
    { name: "Wellness", color: "from-purple-500 to-pink-500", icon: "🧘‍♂️" },
    {
      name: "Productivity",
      color: "from-yellow-500 to-orange-500",
      icon: "⚡",
    },
    { name: "Social", color: "from-pink-500 to-rose-500", icon: "👥" },
    { name: "Creative", color: "from-indigo-500 to-purple-500", icon: "🎨" },
    { name: "Finance", color: "from-green-600 to-teal-600", icon: "💰" },
  ];

  const frequencies = [
    { value: "daily", label: "Daily", icon: "📅" },
    { value: "weekly", label: "Weekly", icon: "📊" },
    { value: "monthly", label: "Monthly", icon: "🗓️" },
  ];

  const habitIcons = [
    "🎯",
    "💪",
    "📚",
    "🧘‍♂️",
    "🏃‍♂️",
    "💧",
    "🌱",
    "✍️",
    "🎨",
    "💰",
    "👥",
    "🧠",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating habit:", formData);
    try{
      const res = await axios.post(`/api/habit/create`, {...formData})
      console.log(res.data)
      if(res.data.success){
        router.push("/dashboard");
      }
    }catch(error){
      console.log(error)
    }
  };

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
      className="max-w-4xl mx-auto p-4 pb-20 md:pb-4"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-purple-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Create New Habit</h1>
            <p className="text-purple-200">Start building a positive routine</p>
          </div>
        </div>
      </motion.div>

      <motion.form
        variants={itemVariants}
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Habit Name */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Habit Name *
              </label>
              <div className="relative">
                <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Morning Meditation"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Describe your habit..."
                rows={3}
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Preferred Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 w-5 h-5" />
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-4">
                Frequency *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {frequencies.map((freq) => (
                  <motion.button
                    key={freq.value}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      setFormData({ ...formData, frequency: freq.value })
                    }
                    className={`p-4 rounded-lg border transition-all ${
                      formData.frequency === freq.value
                        ? "bg-white/20 border-purple-400 text-white"
                        : "bg-white/5 border-white/20 text-purple-200 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-2xl mb-1">{freq.icon}</div>
                    <div className="text-sm font-medium">{freq.label}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-4">
                Category *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <motion.button
                    key={cat.name}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      setFormData({ ...formData, category: cat.name })
                    }
                    className={`p-4 rounded-lg border transition-all ${
                      formData.category === cat.name
                        ? "bg-white/20 border-purple-400 text-white"
                        : "bg-white/5 border-white/20 text-purple-200 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <div className="text-sm font-medium">{cat.name}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Icon */}
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-4">
                Choose an Icon
              </label>
              <div className="grid grid-cols-6 gap-3">
                {habitIcons.map((icon) => (
                  <motion.button
                    key={icon}
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setFormData({ ...formData, icon })}
                    className={`w-12 h-12 rounded-lg border transition-all flex items-center justify-center text-2xl ${
                      formData.icon === icon
                        ? "bg-white/20 border-purple-400"
                        : "bg-white/5 border-white/20 hover:bg-white/10"
                    }`}
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-white/20"
        >
          <Link href="/dashboard">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 text-purple-200 hover:text-white transition-colors"
            >
              Cancel
            </motion.button>
          </Link>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg"
          >
            <Save className="w-5 h-5" />
            <span>Create Habit</span>
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
};

export default CreateHabit;
