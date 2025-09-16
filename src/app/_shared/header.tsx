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
import { usePathname } from "next/navigation";
import Logo from "@/app/_shared/logo"
interface NavigationProps {
  user: any;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onLogout }) => {
  const pathName = usePathname();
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
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className="flex items-center space-x-3">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Target className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-2xl text-white">
                <Logo/>
              </span>
            </Link>

            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path} className="relative">
                  <motion.div
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 font-semibold relative ${
                      isActive(item.path)
                        ? "text-white"
                        : "text-purple-300 hover:bg-gray-500/50"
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
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl -z-10 shadow-lg"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop User Section */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-3 bg-blue-50 rounded-full px-4 py-2">
                <Image
                  src={user?.avatarUrl}
                  alt={user?.name}
                  width={100}
                  height={100}
                  className="w-8 h-8 rounded-full border-2 border-blue-300"
                />
                <span className="text-blue-800 font-semibold text-sm">
                  {user?.name}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogout}
                className="p-3 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <div className="md:hidden flex items-center space-x-2">
                <Image
                  src={user?.avatarUrl}
                  alt={user?.name}
                  width={100}
                  height={100}
                  className="w-8 h-8 rounded-full border-2 border-blue-300"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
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
              className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-blue-200/50"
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
                          ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white"
                          : "text-blue-700 hover:bg-blue-50"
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

                <div className="pt-4 border-t border-blue-200">
                  <motion.button
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onLogout}
                    className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-semibold w-full"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="md:hidden fixed bottom-0 left-0 right-0 backdrop-blur-lg border-t border-blue-200/50 shadow-lg z-50">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.slice(0, 4).map((item) => (
            <Link key={item.path} href={item.path} className="relative flex-1">
              <motion.div
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl relative ${
                  isActive(item.path) ? "text-white" : "text-blue-600"
                }`}
                whileTap={{ scale: 0.9 }}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs font-semibold">
                  {item.label.split(" ")[0]}
                </span>
                {item.isNew && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}
              </motion.div>
              {isActive(item.path) && (
                <motion.div
                  layoutId="activeMobileTab"
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl -z-10 shadow-lg"
                />
              )}
            </Link>
          ))}

          {/* Profile Tab in Mobile Bottom Nav */}
          <Link href="/profile" className="relative flex-1">
            <motion.div
              className={`flex flex-col items-center space-y-1 p-3 rounded-xl ${
                isActive("/profile") ? "text-white" : "text-blue-600"
              }`}
              whileTap={{ scale: 0.9 }}
            >
              <div className="relative">
                <Image
                  src={user?.avatarUrl}
                  alt={user?.name}
                  width={100}
                  height={100}
                  className="w-5 h-5 rounded-full border border-blue-300"
                />
              </div>
              <span className="text-xs font-semibold">Profile</span>
            </motion.div>
            {isActive("/profile") && (
              <motion.div
                layoutId="activeMobileTab"
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl -z-10 shadow-lg"
              />
            )}
          </Link>
        </div>
      </div>

      {/* Spacer for fixed navigation */}
      <div className="h-16"></div>
      <div className="md:hidden h-20"></div>
    </>
  );
};

export default Navigation;
