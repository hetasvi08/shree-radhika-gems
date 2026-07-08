import { Schema, model } from 'mongoose';

export interface Setting {
  key: string;
  value: unknown;
}

const settingSchema = new Schema<Setting>(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

export const SettingModel = model<Setting>('Setting', settingSchema);
