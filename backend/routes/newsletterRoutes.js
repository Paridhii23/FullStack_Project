const express = require("express");
const Newsletter = require("../models/Newsletter");
const router = express.Router();

router.post("/", async (req, res) => {
  const email = new Newsletter(req.body);
  await email.save();
  res.json({ message: "Subscribed" });
});

router.get("/", async (req, res) => {
  const emails = await Newsletter.find();
  res.json(emails);
});

module.exports = router;

