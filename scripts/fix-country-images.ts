import { config } from "dotenv";
import mongoose from "mongoose";

config({ path: ".env.local" });

const updates = [
  {
    slug: "new-zealand",
    image:
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80",
  },
  {
    slug: "spain",
    image:
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80",
  },
  {
    slug: "romania",
    image:
      "https://images.unsplash.com/photo-1584646098378-0874589d76b1?w=800&q=80",
  },
  {
    slug: "czech-republic",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
  },
  {
    slug: "hungary",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80",
  },
  {
    slug: "denmark",
    image:
      "https://images.unsplash.com/photo-1494522358652-f30e61a60313?w=800&q=80",
  },
  {
    slug: "turkey",
    image:
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80",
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
