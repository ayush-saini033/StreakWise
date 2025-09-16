
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  Target,
  TrendingUp,
  Calendar,
} from "lucide-react";
import HabitHeader from "./HabitHeader";
import HabitStats from "./HabitStats";
import HabitChart from "./HabitChart";
import CompletionLogs from "./CompletionLogs";
import EditHabitModal from "./EditHabitModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { mockStats, mockCompletions } from "@/data/mockHabit";
import axios from "axios";
import { useHabitStore } from "@/store/useHabitStore";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { IHabit } from "@/models/habit.model";

const HabitDetailPage: React.FC = () => {
  const habit = useHabitStore((state) => state.getHabit());
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const router = useRouter();

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handleEdit = () => {
    setIsEditModalOpen(true);
  };

  const handleDelete = () => {
    setIsDeleteModalOpen(true);
  };

  const handleSaveHabit = async (updatedData: Partial<IHabit>) => {
    try {
      console.log(updatedData)
      if (habit) {
        const res = await axios.patch(`/api/habit/${habit._id}/edit`, {...updatedData});
        if (res.data.success) {
          toast.success(res.data.message);
          setIsDeleteModalOpen(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
    setIsEditModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    try {
      if(habit){
        const res = await axios.delete(`/api/habit/${habit._id}/remove`);
        if(res.data.success){
          toast.success(res.data.message)
          router.push("/dashboard")
          setIsDeleteModalOpen(false);
        }
      }
    } catch (error) {
      console.log(error)
    }
  };

   if (!habit) {
     return <div>Loading habit...</div>;
   }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Habits</span>
          </button>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              <Edit3 className="w-4 h-4" />
              Edit
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-lg"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </motion.button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="xl:col-span-2 space-y-8">
            <HabitHeader />
            <HabitChart stats={mockStats} />
            <CompletionLogs completions={mockCompletions} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <HabitStats stats={mockStats} />

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700"
            >
              <h3 className="text-lg font-semibold mb-4 text-white">
                Quick Actions
              </h3>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 bg-emerald-800 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <Target className="w-5 h-5" />
                  Mark as Completed
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 bg-blue-800 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <TrendingUp className="w-5 h-5" />
                  View Full Analytics
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 bg-purple-800 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule Reminder
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Modals */}
        <EditHabitModal
          habit={habit}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveHabit}
        />

        <DeleteConfirmModal
          habitName={habit.name}
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
};

export default HabitDetailPage;
