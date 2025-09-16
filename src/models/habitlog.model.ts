import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IHabitLog extends Document {
  user: mongoose.Types.ObjectId;
  habit: mongoose.Types.ObjectId;
  date: string;
  completed: boolean;
}

const HabitLogSchema = new Schema<IHabitLog>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    habit: { type: Schema.Types.ObjectId, ref: "Habit", required: true },
    date: { type: String, required: true },
    completed: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

HabitLogSchema.index({ user: 1, habit: 1, date: 1 }, { unique: true });

export default models.HabitLog || model<IHabitLog>("HabitLog", HabitLogSchema);
