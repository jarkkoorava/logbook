import prisma from "../prisma/client";

export const getAllEquipment = async () => {
  return prisma.equipment.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const getEquipmentById = async (id: number) => {
  return prisma.equipment.findUnique({ where: { id } });
};

export const createEquipment = async (data: {
  name: string;
  make: string;
  model: string;
  size: number;
}) => {
  return prisma.equipment.create({ data });
};

export const updateEquipment = async (
  id: number,
  data: Partial<{
    name: string;
    make: string;
    model: string;
    size: number;
  }>,
) => {
  return prisma.equipment.update({ where: { id }, data });
};

export const deleteEquipment = async (id: number) => {
  return prisma.equipment.delete({ where: { id } });
};
