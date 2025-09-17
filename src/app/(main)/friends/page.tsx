"use client"
import React, { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
} from "lucide-react";
import Image from "next/image";

interface User {
  id: number;
  name: string;
  username: string;
  avatar: string;
  isFollowing: boolean;
  followers: number;
  isOnline?: boolean;
  mutualFriends?: number;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: "Alexandra Chen",
    username: "@alexchen",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: true,
    followers: 12500,
    isOnline: true,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    username: "@marcusj",
    avatar:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: true,
    followers: 8900,
    isOnline: false,
  },
  {
    id: 3,
    name: "Sofia Rodriguez",
    username: "@sofiar",
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: false,
    followers: 15200,
    mutualFriends: 3,
  },
  {
    id: 4,
    name: "David Kim",
    username: "@davidkim",
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: true,
    followers: 6700,
    isOnline: true,
  },
  {
    id: 5,
    name: "Emma Wilson",
    username: "@emmaw",
    avatar:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: false,
    followers: 22100,
    mutualFriends: 7,
  },
  {
    id: 6,
    name: "Jake Thompson",
    username: "@jakethompson",
    avatar:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150",
    isFollowing: false,
    followers: 4300,
    mutualFriends: 2,
  },
];

function FriendsPage() {
  const [activeTab, setActiveTab] = useState<
    "followers" | "following" | "suggestions"
  >("followers");
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");

  const followers = users.filter((user) => user.isFollowing);
  const suggestions = users.filter((user) => !user.isFollowing);

  const handleFollow = (userId: number) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  const filteredUsers = () => {
    let targetUsers: User[] = [];
    switch (activeTab) {
      case "followers":
        targetUsers = followers;
        break;
      case "following":
        targetUsers = followers;
        break;
      case "suggestions":
        targetUsers = suggestions;
        break;
    }

    if (!searchTerm) return targetUsers;
    return targetUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const UserCard = ({ user }: { user: User }) => (
    <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="relative">
            <Image
              src={user.avatar}
              alt={user.name}
              height={100}
              width={100}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-purple-500/30 group-hover:ring-purple-400 transition-all duration-300"
            />
            {user.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse"></div>
            )}
          </div>

          <button
            onClick={() => handleFollow(user.id)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              user.isFollowing
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/25"
                : "bg-gray-700 text-gray-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 hover:text-white border border-gray-600 hover:border-transparent"
            }`}
          >
            {user.isFollowing ? "Following" : "Follow"}
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-white font-semibold text-lg group-hover:text-purple-300 transition-colors duration-300">
            {user.name}
          </h3>
          <p className="text-gray-400 text-sm">{user.username}</p>

          <div className="flex items-center justify-between pt-3 border-t border-gray-700/50">
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                {user.followers.toLocaleString()}
              </span>
            </div>

            {user.mutualFriends && (
              <span className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded-full">
                {user.mutualFriends} mutual
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-black text-white -mt-10">
      <div className="flex">
        <div className="flex-1 p-8">
          {/* Header Stats */}
          <div className="mb-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {followers.length}
                </div>
                <div className="text-gray-400">Followers</div>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  {followers.length}
                </div>
                <div className="text-gray-400">Following</div>
              </div>
              <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-xl border border-green-500/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">
                  {suggestions.length}
                </div>
                <div className="text-gray-400">Suggestions</div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 mb-8 bg-gray-900/50 rounded-2xl p-2 backdrop-blur-xl">
            {["followers", "following", "suggestions"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 capitalize ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 backdrop-blur-xl transition-all duration-300"
            />
          </div>

          {/* User Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredUsers().map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>

          {filteredUsers().length === 0 && (
            <div className="text-center py-12">
              <UserPlus className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">
                No users found
              </h3>
              <p className="text-gray-500">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FriendsPage;
