import "dotenv/config";
import { config } from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import {
  COUNTRIES,
  FAQS,
  SERVICES,
  TESTIMONIALS,
} from "../src/lib/constants";

config({ path: ".env.local" });

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/as-job-placement";

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: String,
  });

  const User = mongoose.models.User || mongoose.model("User", UserSchema);

  const email = process.env.ADMIN_EMAIL || "admin@asjobplacement.com";
  const password = process.env.ADMIN_PASSWORD || "Admin@123456";
  const hash = await bcrypt.hash(password, 12);

  await User.findOneAndUpdate(
    { email },
    { name: "Admin", email, password: hash, role: "admin" },
    { upsert: true }
  );
  console.log("Admin user ready:", email);

  const Service = mongoose.models.ServiceDoc ||
    mongoose.model(
      "ServiceDoc",
      new mongoose.Schema({
        slug: String,
        title: String,
        description: String,
        icon: String,
        href: String,
        active: Boolean,
        order: Number,
      })
    );

  for (const [i, s] of SERVICES.entries()) {
    await Service.findOneAndUpdate(
      { slug: s.slug },
      { ...s, active: true, order: i },
      { upsert: true }
    );
  }
  console.log("Services seeded:", SERVICES.length);

  const Country =
    mongoose.models.CountryDoc ||
    mongoose.model(
      "CountryDoc",
      new mongoose.Schema({
        slug: String,
        name: String,
        code: String,
        description: String,
        image: String,
        active: Boolean,
        order: Number,
      })
    );

  for (const [i, c] of COUNTRIES.entries()) {
    await Country.findOneAndUpdate(
      { slug: c.slug },
      { ...c, active: true, order: i },
      { upsert: true }
    );
  }
  console.log("Countries seeded:", COUNTRIES.length);

  const Testimonial =
    mongoose.models.Testimonial ||
    mongoose.model(
      "Testimonial",
      new mongoose.Schema({
        name: String,
        role: String,
        rating: Number,
        comment: String,
        image: String,
        active: Boolean,
      })
    );

  await Testimonial.deleteMany({});
  await Testimonial.insertMany(
    TESTIMONIALS.map((t) => ({ ...t, active: true }))
  );
  console.log("Testimonials seeded:", TESTIMONIALS.length);

  const Faq =
    mongoose.models.Faq ||
    mongoose.model(
      "Faq",
      new mongoose.Schema({
        category: String,
        question: String,
        answer: String,
        order: Number,
        active: Boolean,
      })
    );

  await Faq.deleteMany({});
  await Faq.insertMany(
    FAQS.map((f, i) => ({ ...f, order: i, active: true }))
  );
  console.log("FAQs seeded:", FAQS.length);

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
