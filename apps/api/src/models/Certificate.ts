import { Schema, model } from 'mongoose';

export interface Certificate {
  certificateNumber: string;
  product: Schema.Types.ObjectId;
  labName: string;
  status: 'verified' | 'pending' | 'expired';
  issueDate?: Date;
  expiryDate?: Date;
  pdfUrl?: string;
  qrCodeUrl?: string;
  origin?: string;
  weight?: number;
  notes?: string;
}

const certificateSchema = new Schema<Certificate>(
  {
    certificateNumber: { type: String, required: true, unique: true, index: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    labName: { type: String, required: true },
    status: { type: String, enum: ['verified', 'pending', 'expired'], default: 'pending' },
    issueDate: { type: Date },
    expiryDate: { type: Date },
    pdfUrl: { type: String },
    qrCodeUrl: { type: String },
    origin: { type: String },
    weight: { type: Number },
    notes: { type: String }
  },
  { timestamps: true }
);

export const CertificateModel = model<Certificate>('Certificate', certificateSchema);
