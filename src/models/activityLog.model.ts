/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose, { Schema, Document } from "mongoose";

export interface IActivityLog extends Document {
  user: mongoose.Types.ObjectId;
  type: "check-in" | "new-habit" | "follow";
  data: any;
  timestamp: Date;
}

const ActivityLogSchema: Schema<IActivityLog> = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  type: {
    type: String,
    enum: ["check-in", "new-habit", "follow"],
    required: true,
  },
  data: { type: Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);
