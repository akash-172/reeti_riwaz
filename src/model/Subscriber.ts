import mongoose, { Document, Schema } from "mongoose";

export interface ISubscriber extends Document {
  email: string;
  subscribedAt: Date;
}

const SubscriberSchema: Schema<ISubscriber> = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Email validation
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models?.Subscriber ||
  mongoose.model<ISubscriber>("Subscriber", SubscriberSchema);
