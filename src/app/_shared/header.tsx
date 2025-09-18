"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  Home,
  Users,
  Plus,
  User,
  LogOut,
  Activity,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/app/_shared/logo";

interface NavigationProps {
  user: any;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onLogout }) => {
  const pathName = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Dashboard" },
    { path: "/feed", icon: Activity, label: "Active Feed", isNew: true },
    { path: "/friends", icon: Users, label: "Friends" },
    { path: "/add-habit", icon: Plus, label: "Add Habit" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  const isActive = (path: string) => pathName.includes(path);

  return (
    <>
      <nav className="fixed top-2 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg shadow-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 gap-2">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Target className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-2xl text-white font-bold">
                <Logo />
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path} className="relative">
                  <motion.div
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 font-semibold relative ${
                      isActive(item.path)
                        ? "text-white"
                        : "text-gray-300 hover:text-white hover:bg-gray-700/40"
                    }`}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                    {item.isNew && (
                      <motion.span
                        className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        NEW
                      </motion.span>
                    )}
                  </motion.div>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl -z-10 shadow-lg"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop User Section */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <>
                  <div className="flex items-center space-x-3 bg-gray-900/60 rounded-full px-4 py-2">
                    <Image
                      src={user?.avatarUrl || "/default-avatar.png"}
                      alt={user?.name || "User"}
                      width={40}
                      height={40}
                      className="w-8 h-8 rounded-full border-2 border-blue-400"
                    />
                    <span className="text-white font-medium text-sm">
                      {user?.name || "Guest"}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onLogout}
                    className="p-3 text-red-500 hover:text-red-600 hover:bg-red-100/10 rounded-full transition-all duration-200"
                  >
                    <LogOut className="w-5 h-5" />
                  </motion.button>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push("/login")}
                  className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl cursor-pointer shadow-lg hover:opacity-90 transition-all duration-200"
                >
                  Get Started
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              {user ? (
                <Image
                  src={user?.avatarUrl || "/default-avatar.png"}
                  alt={user?.name || "User"}
                  width={40}
                  height={40}
                  className="w-8 h-8 rounded-full border-2 border-blue-400"
                />
              ) : (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push("/login")}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg cursor-pointer shadow-lg hover:opacity-90 transition-all duration-200"
                >
                  Get Started
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-black/95 backdrop-blur-lg border-t border-gray-700"
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <motion.div
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-semibold relative ${
                        isActive(item.path)
                          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                          : "text-gray-300 hover:text-white hover:bg-gray-700/40"
                      }`}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                      {item.isNew && (
                        <span className="bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                          NEW
                        </span>
                      )}
                    </motion.div>
                  </Link>
                ))}

                {user && (
                  <div className="pt-4 border-t border-gray-700">
                    <motion.button
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onLogout}
                      className="flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all duration-200 font-semibold w-full"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-16"></div>
    </>
  );
};

export default Navigation;
