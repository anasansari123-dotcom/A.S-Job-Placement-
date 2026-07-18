import { config } from "dotenv";
import mongoose from "mongoose";

config({ path: ".env.local" });

const updates = [
  {
    slug: "poland",
    image:
      "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&q=80",
  },
  {
    slug: "qatar",
    image:
      "https://images.unsplash.com/photo-1683194247996-43897678c94c?w=800&q=80",
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI missing");
  await mongoose.connect(uri);

  for (const u of updates) {
    const res = await mongoose.connection.db
      ?.collection("countrydocs")
      .updateOne({ slug: u.slug }, { $set: { image: u.image } });
    console.log(u.slug, res?.modifiedCount ? "updated" : "not found / same");
  }

  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
