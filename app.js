import express from "express";
import { PORT } from "./config/.env.js";
import userRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import authRouter from "./routes/auth.routes.js";
import connectToDatabase from "./database/mongoDB.js";
import errorMiddleware from "./middlewares/error.middlewares.js";

console.log(PORT);
const app = express();

// API/V1/AUTH/SIGN-UP
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);
app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.send("Welcome to the Subscription Tracker API!");
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}: http://localhost:${PORT}`);

  // connect to database
  await connectToDatabase();
});
