import mongoose from "mongoose";
import Coupon from "../src/models/Coupon.js";
import Order from "../src/models/Order.js";
import Product from "../src/models/Product.js";
import User from "../src/models/User.js";
import { connectDB } from "../src/config/db.js";
import { products, reviews } from "../src/data/products.js";

const seed = async () => {
  await connectDB();
  await Promise.all([Order.deleteMany(), Product.deleteMany(), User.deleteMany(), Coupon.deleteMany()]);

  const admin = await User.create({
    name: "Admin User",
    email: "admin@commercewave.test",
    password: "Password123!",
    role: "admin"
  });

  const customer = await User.create({
    name: "Taylor Customer",
    email: "customer@commercewave.test",
    password: "Password123!",
    role: "customer",
    address: {
      street: "42 Market Street",
      city: "San Francisco",
      state: "CA",
      postalCode: "94105",
      country: "United States"
    }
  });

  const seededProducts = products.map((product, index) => ({
    ...product,
    reviews: reviews.map((review) => ({
      ...review,
      user: index % 2 === 0 ? customer._id : admin._id,
      name: index % 2 === 0 ? customer.name : admin.name
    }))
  }));

  await Product.insertMany(seededProducts);
  await Coupon.create({
    code: "WELCOME10",
    discountPercent: 10,
    active: true
  });

  console.log("Seed complete");
  console.log("Admin: admin@commercewave.test / Password123!");
  console.log("Customer: customer@commercewave.test / Password123!");
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
