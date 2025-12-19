const express = require("express");
const Client = require("../models/Client");
const router = express.Router();

// Add client
router.post("/", async (req, res) => {
  const client = new Client(req.body);
  await client.save();
  res.json(client);
});

// Get all clients
router.get("/", async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

module.exports = router;

