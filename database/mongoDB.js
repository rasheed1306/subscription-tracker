import mongoose from "mongoose";

import { DB_URI, NODE_ENV } from "../config/.env.js";

if (!DB_URI) {
  throw new Error(
    "Please define MONGODB URI inside of .env<development/production local"
  );
}

const connectToDatabase = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(`connect to the database at ${NODE_ENV} mode`);
  } catch (e) {
    console.log("Error connecting to database: ", e);
  }
};

export default connectToDatabase;
