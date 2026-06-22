
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");


const connectDB = require("./config/db");



dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://ai-travel-planner-chi-kohl.vercel.app"
    ],
    credentials: true,
  })
);

const authRoutes = require("./router/authRoutes");
const tripRoutes = require("./router/tripRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
