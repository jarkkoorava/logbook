import prisma from "../prisma/client";

export const getAllLocations = async () => {
  return prisma.location.findMany({
    orderBy: { name: "asc" },
  });
};

export const getLocationById = async (id: number) => {
  return prisma.location.findUnique({ where: { id } });
};

export const createLocation = async (data: {
  name: string;
  country?: string;
  airfield: boolean;
  ICAO: boolean;
  coordinates: string;
  latitude?: number;
  longitude?: number;
}) => {
  return prisma.location.create({ data });
};

export const updateLocation = async (
  id: number,
  data: Partial<{
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }>,
) => {
  return prisma.location.update({ where: { id }, data });
};

export const deleteLocation = async (id: number) => {
  return prisma.location.delete({ where: { id } });
};
