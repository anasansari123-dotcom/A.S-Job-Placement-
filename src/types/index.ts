export type NavChild = {
  label: string;
  href: string;
};

export type NavLink = {
  label: string;
  href: string;
  children?: readonly NavChild[];
};

export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  href: string;
};

export type CountryItem = {
  slug: string;
  name: string;
  code: string;
  description: string;
  image: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
};

export type FaqItem = {
  category: string;
  question: string;
  answer: string;
};

export type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  service?: string;
  country?: string;
  message: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type NewsletterPayload = {
  email: string;
};

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
};

export type DashboardStats = {
  inquiries: number;
  unreadInquiries: number;
  services: number;
  testimonials: number;
  faqs: number;
  countries: number;
};
