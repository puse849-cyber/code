import { validationResult } from "express-validator";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken, toAuthUser } from "../utils/token.js";

const sendAuthResponse = (res, user, status = 200) => {
  res.status(status).json({
    user: toAuthUser(user),
    token: signToken(user)
  });
};

export const register = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ message: "Validation failed.", errors: errors.array() });
  }

  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  const role = (await User.countDocuments()) === 0 ? "admin" : "customer";
  const user = await User.create({ name, email, password, role });
  return sendAuthResponse(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ message: "Validation failed.", errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  return sendAuthResponse(res, user);
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("wishlist");
  res.json({ user: toAuthUser(user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.name = req.body.name ?? user.name;
  user.address = req.body.address ?? user.address;

  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();
  res.json({ user: toAuthUser(user) });
});
