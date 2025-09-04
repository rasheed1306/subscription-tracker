import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/", (req, res) =>
  res.json({ title: "GET all subscriptions" })
);
subscriptionRouter.get("/:id", (req, res) => {
  res.json({ title: "GET subscription details" });
});
subscriptionRouter.post("/", (req, res) =>
  res.json({ title: "CREATE subscriptions" })
);
subscriptionRouter.put("/:id", (req, res) =>
  res.json({ title: "UPDATE a subscription" })
);
subscriptionRouter.delete("/:id", (req, res) => {
  res.json({ title: "DELETE a subscription" });
});
subscriptionRouter.get("/user/:id", (req, res) => {
  res.json({ title: "GET all subscriptions" });
});
subscriptionRouter.put("/:id/cancel", (req, res) => {
  res.json({ title: "CANCEL subscription" });
});
subscriptionRouter.get("/upcoming-renewals", (req, res) => {
  res.json({ title: "GET upcoming renewals" });
});

export default subscriptionRouter;
