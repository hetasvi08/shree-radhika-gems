import { Schema, model } from 'mongoose';

export interface Appointment {
  user?: Schema.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  mode: 'video' | 'whatsapp' | 'call' | 'in-person';
  status: 'pending' | 'approved' | 'rejected' | 'rescheduled' | 'completed';
  preferredDate: Date;
  purpose: string;
  notes?: string;
}

const appointmentSchema = new Schema<Appointment>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    mode: { type: String, enum: ['video', 'whatsapp', 'call', 'in-person'], default: 'video' },
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'rescheduled', 'completed'], default: 'pending' },
    preferredDate: { type: Date, required: true },
    purpose: { type: String, required: true },
    notes: { type: String }
  },
  { timestamps: true }
);

export const AppointmentModel = model<Appointment>('Appointment', appointmentSchema);
