import { type Request, type Response } from "express";
import * as equipmentService from "@services/equipmentService";

export const getAll = async (req: Request, res: Response) => {
  try {
    const equipment = await equipmentService.getAllEquipment();
    res.json(equipment);
  } catch (err) {
    console.error("Error getting equipment: ", err);
    res.status(500).json({ error: "Failed to get equipment" });
  }
};

export const getOne = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id!);
    const equipment = await equipmentService.getEquipmentById(id);
    if (!equipment) return res.status(404).json({ error: "Not found" });
    res.json(equipment);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const newEquipment = await equipmentService.createEquipment(req.body);
    console.log(req.body);
    res.status(201).json(newEquipment);
  } catch {
    res.status(400).json({ error: "Failed to create equipment" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id!);
    const updated = await equipmentService.updateEquipment(id, req.body);
    res.json(updated);
  } catch {
    res.status(400).json({ error: "Failed to update equipment" });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id!);
    await equipmentService.deleteEquipment(id);
    res.status(204).send();
  } catch {
    res.status(400).json({ error: "Failed to delete equipment" });
  }
};
