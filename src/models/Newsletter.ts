import { Schema, models, model } from "mongoose";

export interface INewsletter {
  email: string;
  active: boolean;
  createdAt: Date;
}

const NewsletterSchema = new Schema<INewsletter>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Newsletter =
  models.Newsletter || model<INewsletter>("Newsletter", NewsletterSchema);
