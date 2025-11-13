import { type Request, type Response } from "express";
import * as skydiveService from "@services/skydiveService";

export const getAll = async (req: Request, res: Response) => {
  try {
    const skydives = await skydiveService.getAllSkydives();
    res.json(skydives);
  } catch (err) {
    console.error("Error getting skydives: ", err);
    res.status(500).json({ error: "Failed to get skydives" });
  }
};

export const getOne = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const skydive = await skydiveService.getSkydiveById(id);
    if (!skydive) return res.status(404).json({ error: "Skydive not found" });
    res.json(skydive);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};
