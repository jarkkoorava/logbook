import prisma from "../prisma/client";

export const getAllSkydives = async () => {
  return prisma.skydive.findMany({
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
};

export const getSkydiveById = async (id: number) => {
  return prisma.skydive.findUnique({
    where: { id },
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
};
