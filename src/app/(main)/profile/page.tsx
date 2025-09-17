"use client"
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Edit,
  Camera,
  Flame,
  Trophy,
  Calendar,
  TrendingUp,
  Target,
  Users,
  UserPlus,
} from "lucide-react";
import Image from "next/image";
import {useUser} from "@/hooks/useUser"
import LoadingPage from "@/app/_shared/loading";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
   const { user, loading, error } = useUser();

   const [profileData, setProfileData] = useState({
     name: "John Doe",
     email: "john@example.com",
     avatarUrl: "",
     bio: "Building better habits one day at a time 🚀",
     location: "San Francisco, CA",
   });

   useEffect(() => {
     if (user) {
       setProfileData({
         name: user.name || "John Doe",
         email: user.email || "john@example.com",
         avatarUrl: user.avatarUrl || "",
         bio: user.bio || "Building better habits one day at a time 🚀",
         location: user.location || "San Francisco, CA",
       });
     }
   }, [user]);

   if (loading) return <p>Loading user...</p>;
   if (error) return <p>Error loading user</p>;

  const stats = [
    {
      label: "Followers",
      value: user?.followers ?? 0,
      icon: Users,
      color: "from-pink-500 to-red-500",
    },
    {
      label: "Following",
      value: user?.following ?? 0,
      icon: UserPlus,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Total Habits",
      value: 12,
      icon: Target,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Current Streak",
      value: 45,
      icon: Flame,
      color: "from-orange-500 to-red-500",
    },
    {
      label: "Habits Completed",
      value: 234,
      icon: Trophy,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Friends",
      value: 18,
      icon: Users,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const achievements = [
    {
      name: "First Habit",
      description: "Created your first habit",
      icon: "🎯",
      unlocked: true,
    },
    {
      name: "Week Warrior",
      description: "Maintained a 7-day streak",
      icon: "🔥",
      unlocked: true,
    },
    {
      name: "Month Master",
      description: "Maintained a 30-day streak",
      icon: "🏆",
      unlocked: true,
    },
    {
      name: "Social Butterfly",
      description: "Connected with 10 friends",
      icon: "👥",
      unlocked: true,
    },
    {
      name: "Consistency King",
      description: "Maintained a 100-day streak",
      icon: "👑",
      unlocked: false,
    },
    {
      name: "Habit Hero",
      description: "Completed 1000 habits",
      icon: "⭐",
      unlocked: false,
    },
  ];

  const recentActivity = [
    { habit: "Morning Meditation", date: "2024-01-15", completed: true },
    { habit: "Read 30 Minutes", date: "2024-01-15", completed: true },
    { habit: "Exercise", date: "2024-01-14", completed: true },
    { habit: "Drink Water", date: "2024-01-14", completed: false },
  ];

  const handleSave = () => {
    setIsEditing(false);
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

   if (loading) return <LoadingPage />;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto p-4 pb-20 md:pb-4"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Section */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <Image
                  src={
                    user?.avatarUrl ||
                    "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  }
                  alt="Profile"
                  height={100}
                  width={100}
                  className="w-24 h-24 rounded-full border-4 border-white/20 mx-auto"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`${
                    !isEditing && "hidden"
                  } absolute bottom-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-full text-white shadow-lg`}
                >
                  <Camera className="w-4 h-4" />
                </motion.button>
              </div>

              {isEditing ? (
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) =>
                      setProfileData({ ...profileData, name: e.target.value })
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="email"
                    disabled
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData({ ...profileData, email: e.target.value })
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-center focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-not-allowed"
                  />
                  <textarea
                    value={profileData.bio}
                    onChange={(e) =>
                      setProfileData({ ...profileData, bio: e.target.value })
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                    rows={2}
                  />
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        location: e.target.value,
                      })
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSave}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-medium"
                    >
                      Save
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-white/20 text-white py-2 rounded-lg font-medium"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <h2 className="text-2xl font-bold text-white">
                    {profileData.name}
                  </h2>
                  <p className="text-purple-200 mb-2">{profileData.email}</p>
                  <p className="text-purple-200 mb-2">{profileData.bio}</p>
                  <p className="text-purple-300 text-sm mb-4">
                    {profileData.location}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditing(true)}
                    className="flex items-center w-full justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition duration-200"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </motion.button>

                  
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 rounded-xl p-4 text-center"
                >
                  <div
                    className={`w-8 h-8 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2`}
                  >
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-purple-200">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
          {/* Achievements */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <Trophy className="w-6 h-6 text-white" />
              <h3 className="text-2xl font-bold text-white">Achievements</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border ${
                    achievement.unlocked
                      ? "bg-white/20 border-green-400/50"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`text-2xl ${
                        !achievement.unlocked && "grayscale opacity-50"
                      }`}
                    >
                      {achievement.icon}
                    </div>
                    <div>
                      <h4
                        className={`font-semibold ${
                          achievement.unlocked
                            ? "text-white"
                            : "text-purple-300"
                        }`}
                      >
                        {achievement.name}
                      </h4>
                      <p
                        className={`text-sm ${
                          achievement.unlocked
                            ? "text-purple-200"
                            : "text-purple-400"
                        }`}
                      >
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                  {achievement.unlocked && (
                    <div className="mt-2 text-green-400 text-sm font-medium">
                      ✓ Unlocked
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
              <h3 className="text-2xl font-bold text-white">Recent Activity</h3>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-white/10 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        activity.completed ? "bg-green-400" : "bg-red-400"
                      }`}
                    />
                    <span className="text-white font-medium">
                      {activity.habit}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-purple-300" />
                    <span className="text-purple-200 text-sm">
                      {activity.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default UserProfile;
