import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signToken = (user) => (
  jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn })
);

export const toAuthUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  address: user.address,
  wishlist: user.wishlist
});
