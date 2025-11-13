import express from "express";
import cors from "cors";

import equipmentRoutes from "@routes/equipment";
import skydiveRoutes from "@routes/skydive";
import locationRoutes from "@routes/location";

import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("works"));

app.use("/api/equipment", equipmentRoutes);
app.use("/api/skydives", skydiveRoutes);
app.use("/api/locations", locationRoutes);

app.listen(3001, () => console.log("Backend running on port 3001"));
