"use client"

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  UserPlus,
  Flame,
  Users,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

const FriendsActivity = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const friends = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      totalStreak: 45,
      habits: ["Morning Run", "Meditation", "Reading"],
    },
    {
      id: 2,
      name: "Mike Chen",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      totalStreak: 32,
      habits: ["Coding Practice", "Gym", "Journaling"],
    },
    {
      id: 3,
      name: "Emma Davis",
      avatar:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      totalStreak: 28,
      habits: ["Yoga", "Language Learning", "Drawing"],
    },
  ];

  const activities = [
    {
      id: 1,
      user: "Sarah Johnson",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      action: "completed",
      habit: "Morning Run",
      streak: 15,
      time: "2 hours ago",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 2,
      user: "Mike Chen",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      action: "completed",
      habit: "Coding Practice",
      streak: 8,
      time: "4 hours ago",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      user: "Emma Davis",
      avatar:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      action: "started",
      habit: "Language Learning",
      streak: 1,
      time: "6 hours ago",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      user: "Sarah Johnson",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      action: "completed",
      habit: "Meditation",
      streak: 22,
      time: "8 hours ago",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const suggestedUsers = [
    {
      id: 4,
      name: "Alex Rodriguez",
      avatar:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      mutualFriends: 3,
      commonHabits: ["Exercise", "Reading"],
    },
    {
      id: 5,
      name: "Lisa Wang",
      avatar:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      mutualFriends: 2,
      commonHabits: ["Meditation", "Yoga"],
    },
  ];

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
        <h1 className="text-3xl font-bold text-white mb-2">Friends Activity</h1>
        <p className="text-purple-200">
          Stay motivated with your accountability partners
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for friends..."
            className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
          </div>

          <div className="space-y-4">
            {activities.map((activity) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ y: -2 }}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20"
              >
                <div className="flex items-center space-x-3">
                  <Image
                    src={activity.avatar}
                    alt={activity.user}
                    height={100}
                    width={100}
                    className="w-12 h-12 rounded-full border-2 border-white/20"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-white font-semibold">
                        {activity.user}
                      </span>
                      <span className="text-purple-200">
                        {activity.action === "completed"
                          ? "completed"
                          : "started"}
                      </span>
                      <span className="text-white font-medium">
                        {activity.habit}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-sm text-purple-200">
                          {activity.streak} day streak
                        </span>
                      </div>
                      <span className="text-sm text-purple-300">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${activity.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Friends & Suggestions Sidebar */}
        <motion.div variants={itemVariants} className="space-y-8">
          {/* Friends List */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-white" />
              <h3 className="text-xl font-bold text-white">Your Friends</h3>
            </div>
            <div className="space-y-3">
              {friends.map((friend) => (
                <motion.div
                  key={friend.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Image
                      src={friend.avatar}
                      alt={friend.name}
                      height={100}
                      width={100}
                      className="w-10 h-10 rounded-full border-2 border-white/20"
                    />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">
                        {friend.name}
                      </h4>
                      <div className="flex items-center space-x-1">
                        <Flame className="w-3 h-3 text-orange-400" />
                        <span className="text-sm text-purple-200">
                          {friend.totalStreak} total streak
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {friend.habits.slice(0, 2).map((habit, index) => (
                      <span
                        key={index}
                        className="text-xs bg-white/20 text-purple-200 px-2 py-1 rounded-full"
                      >
                        {habit}
                      </span>
                    ))}
                    {friend.habits.length > 2 && (
                      <span className="text-xs text-purple-300">
                        +{friend.habits.length - 2} more
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Suggested Friends */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Suggested for You
            </h3>
            <div className="space-y-3">
              {suggestedUsers.map((suggestion) => (
                <motion.div
                  key={suggestion.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Image
                      src={suggestion.avatar}
                      alt={suggestion.name}
                      height={100}
                      width={100}
                      className="w-10 h-10 rounded-full border-2 border-white/20"
                    />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">
                        {suggestion.name}
                      </h4>
                      <p className="text-sm text-purple-200">
                        {suggestion.mutualFriends} mutual friends
                      </p>
                    </div>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-purple-300 mb-1">
                      Common habits:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {suggestion.commonHabits.map((habit, index) => (
                        <span
                          key={index}
                          className="text-xs bg-white/20 text-purple-200 px-2 py-1 rounded-full"
                        >
                          {habit}
                        </span>
                      ))}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium py-2 px-3 rounded-lg"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Follow</span>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FriendsActivity;
