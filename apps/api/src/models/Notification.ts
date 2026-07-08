import { Schema, model } from 'mongoose';

export interface Notification {
  user?: Schema.Types.ObjectId;
  channel: 'email' | 'sms' | 'whatsapp' | 'in-app';
  type: string;
  title: string;
  message: string;
  status: 'queued' | 'sent' | 'failed' | 'read';
  payload?: Record<string, unknown>;
}

const notificationSchema = new Schema<Notification>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    channel: { type: String, enum: ['email', 'sms', 'whatsapp', 'in-app'], required: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['queued', 'sent', 'failed', 'read'], default: 'queued' },
    payload: { type: Schema.Types.Mixed }
  },
  { timestamps: true }
);

export const NotificationModel = model<Notification>('Notification', notificationSchema);
