import { Schema, models, model } from "mongoose";

export interface ITestimonial {
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
  active: boolean;
}

export interface IFaq {
  category: string;
  question: string;
  answer: string;
  order: number;
  active: boolean;
}

export interface IServiceDoc {
  slug: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  active: boolean;
  order: number;
}

export interface ICountryDoc {
  slug: string;
  name: string;
  code: string;
  description: string;
  image: string;
  active: boolean;
  order: number;
}

export interface ISettings {
  key: string;
  value: Record<string, unknown>;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: String,
    role: String,
    rating: { type: Number, default: 5 },
    comment: String,
    image: String,
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const FaqSchema = new Schema<IFaq>(
  {
    category: String,
    question: String,
    answer: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ServiceSchema = new Schema<IServiceDoc>(
  {
    slug: { type: String, unique: true },
    title: String,
    description: String,
    icon: String,
    href: String,
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const CountrySchema = new Schema<ICountryDoc>(
  {
    slug: { type: String, unique: true },
    name: String,
    code: String,
    description: String,
    image: String,
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const SettingsSchema = new Schema<ISettings>(
  {
    key: { type: String, unique: true },
    value: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Testimonial =
  models.Testimonial || model<ITestimonial>("Testimonial", TestimonialSchema);
export const Faq = models.Faq || model<IFaq>("Faq", FaqSchema);
export const ServiceDoc =
  models.ServiceDoc || model<IServiceDoc>("ServiceDoc", ServiceSchema);
export const CountryDoc =
  models.CountryDoc || model<ICountryDoc>("CountryDoc", CountrySchema);
export const Settings =
  models.Settings || model<ISettings>("Settings", SettingsSchema);
