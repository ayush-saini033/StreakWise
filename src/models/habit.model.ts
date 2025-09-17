import mongoose, { Schema, Document, models, model } from "mongoose";

export type Frequency = "daily" | "weekly" | "monthly";

export interface IHabit extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  category: string;
  frequency: Frequency;
  time?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const HabitSchema: Schema<IHabit> = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      required: true,
    },
    time: { type: String }, 
    icon: { type: String }, 
  },
  {
    timestamps: true, 
  }
);

HabitSchema.index({ user: 1, name: 1 }, { unique: true });

export default models.Habit || model<IHabit>("Habit", HabitSchema);
