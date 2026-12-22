import express from "express";
import cors from "cors";
import { sequelize } from "./db";
import { Trip } from "../models/trips";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  }),
  express.json(),
);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
  console.log(res);
});

app.get("/trips", async (_req, res) => {
  try {
    const trips = await Trip.findAll();
    res.json(trips);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load trips" });
  }
});

app.post("/trips", async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Could not create trip" });
  }
});

app.put("/trips/:id", async (req, res) => {
  try {
    const trip = await Trip.findByPk(req.params.id);
    if (!trip) {
      res.status(404).json({ error: "Trip not found" });
      return;
    }
    await trip.update(req.body);
    res.json(trip);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Could not update trip" });
  }
});

app.delete("/trips/:id", async (req, res) => {
  try {
    const trip = await Trip.findByPk(req.params.id);
    if (!trip) {
      res.status(404).json({ error: "Trip not found" });
      return;
    }
    await trip.destroy();
    res.sendStatus(204);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Could not delete trip" });
  }
});

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database");

    app.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not connect to the database:", error);
    process.exit(1);
  }
}

start();
