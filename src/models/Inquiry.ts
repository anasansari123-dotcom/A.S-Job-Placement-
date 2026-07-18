import { Schema, models, model } from "mongoose";

export interface IInquiry {
  name: string;
  email: string;
  phone: string;
  service?: string;
  country?: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  source: "inquiry" | "contact" | "consultation";
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    service: String,
    country: String,
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    source: {
      type: String,
      enum: ["inquiry", "contact", "consultation"],
      default: "inquiry",
    },
  },
  { timestamps: true }
);

export const Inquiry =
  models.Inquiry || model<IInquiry>("Inquiry", InquirySchema);
