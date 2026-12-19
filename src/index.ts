import express from "express";
import cors from "cors";
import { sequelize } from "./db";
import { Trip } from "../models/trips";

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
  console.log(res);
});

app.get("/trips", async (_req, res) => {
  try {
    const trips = await Trip.findAll();
    res.json(trips);
    console.log(res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load trips" });
  }
});

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not connect to the database:", error);
    process.exit(1);
  }
}

start();
