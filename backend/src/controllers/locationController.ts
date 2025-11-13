import { type Request, type Response } from "express";
import * as locationService from "@services/locationService";

export const getAll = async (req: Request, res: Response) => {
  try {
    const locations = await locationService.getAllLocations();
    res.json(locations);
  } catch (err) {
    console.error("Error getting locations: ", err);
    res.status(500).json({ error: "Failed to get locations" });
  }
};

export const getOne = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const location = await locationService.getLocationById(id);
    if (!location) return res.status(404).json({ error: "Location not found" });
    res.json(location);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const newLocation = await locationService.createLocation(req.body);
    res.status(201).json(newLocation);
  } catch {
    res.status(400).json({ error: "Failed to create location" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id!);
    const updated = await locationService.updateLocation(id, req.body);
    res.json(updated);
  } catch {
    res.status(400).json({ error: "Failed to update location" });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id!);
    await locationService.deleteLocation(id);
    res.status(204).send();
  } catch {
    res.status(400).json({ error: "Failed to delete location" });
  }
};
