import mongoose, { Schema, Document, models, model } from 'mongoose';

export interface ICheckIn extends Document {
  habit: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  date: Date;
}

const CheckInSchema: Schema<ICheckIn> = new Schema({
  habit: { type: Schema.Types.ObjectId, ref: 'Habit', required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true } 
});

CheckInSchema.index({ habit: 1, user: 1, date: 1 }, { unique: true });

export default models.CheckIn || model<ICheckIn>('CheckIn', CheckInSchema);
