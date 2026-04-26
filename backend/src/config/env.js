import dotenv from "dotenv";

dotenv.config();

export const env = {
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  demoPaymentEnabled: process.env.DEMO_PAYMENT_ENABLED !== "false",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "30d",
  jwtSecret: process.env.JWT_SECRET || "dev-only-change-me",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/commercewave",
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || ""
};

export const assertProductionConfig = () => {
  if (env.nodeEnv === "production" && env.jwtSecret === "dev-only-change-me") {
    throw new Error("JWT_SECRET must be set in production.");
  }
};
