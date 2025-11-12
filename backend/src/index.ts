import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

import dotenv from "dotenv";
dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("works"));

app.get("/api/skydives", async (req, res) => {
  try {
    const skydives = await prisma.skydive.findMany({
      include: {
        location: true,
        equipment: true,
        aircraftRegistration: {
          include: {
            aircraft: true,
          },
        },
      },
    });
    res.json(skydives);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Failed to get skydives",
    });
  }
});

app.listen(3001, () => console.log("Backend running on port 3001"));
