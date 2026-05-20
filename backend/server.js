const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();


app.use(cors());
app.use(express.json());

const syncRoutes = require("./src/routes/sync.routes");
const authRoutes = require("./src/routes/auth.routes");
const dealsRoutes = require("./src/routes/deals.routes");
const chatRoutes = require("./src/routes/chat.routes");

const syncDepartments =
require("./src/services/departmentsSync.service");

syncDepartments();

app.use("/api/auth", authRoutes);
app.use("/api/deals", dealsRoutes);
app.use("/api", syncRoutes);
require("./src/cron/sync.cron");
app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Bitrix Backend Running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});