const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARE (ORDER MATTERS)
app.use(cors());
app.use(express.json());

// ✅ ROUTES
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/newsletter", require("./routes/newsletterRoutes"));

// ✅ CONNECT MONGODB
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fullstackDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

