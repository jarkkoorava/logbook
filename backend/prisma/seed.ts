import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed");

  console.log("Clearing existing data");

  await prisma.studentDrop.deleteMany();
  await prisma.studentExercise.deleteMany();
  await prisma.curriculumPhase.deleteMany();
  await prisma.student.deleteMany();

  await prisma.skydive.deleteMany();
  await prisma.equipment.deleteMany();
  await prisma.location.deleteMany();

  await prisma.aircraftEngineHistory.deleteMany();
  await prisma.aircraftEngine.deleteMany();
  await prisma.aircraftRegistration.deleteMany();
  await prisma.aircraft.deleteMany();
  await prisma.aircraftCategory.deleteMany();

  await prisma.user.deleteMany();
  await prisma.userRole.deleteMany();

  console.log("All tables cleared");

  await prisma.userRole.upsert({
    where: { type: "admin" },
    update: {},
    create: { type: "admin" },
  });

  await prisma.userRole.upsert({
    where: { type: "user" },
    update: {},
    create: { type: "user" },
  });

  const adminRole = await prisma.userRole.findUnique({
    where: { type: "admin" },
  });

  console.log("Roles created");

  const me = await prisma.user.upsert({
    where: { email: "jarkko.orava@gmail.com" },
    update: {},
    create: {
      email: "jarkko.orava@gmail.com",
      passwordHash: "1234",
      name: "Jarkko Orava",
      roleId: adminRole!.id,
      licenseNumber: "",
      country: "Finland",
    },
  });

  console.log("User created");

  await prisma.aircraftCategory.createMany({
    data: [
      { id: 1, name: "airplane" },
      { id: 2, name: "helicopter" },
      { id: 3, name: "balloon" },
    ],
  });

  console.log("Aircraft categories created");

  const airplaneCat = await prisma.aircraftCategory.findUnique({
    where: { name: "airplane" },
  });

  const aircraft = await prisma.aircraft.create({
    data: {
      nickname: "OH-EKO",
      manufacturer: "Cessna",
      model: "182P",
      categoryId: airplaneCat!.id,
      registrations: {
        create: {
          registration: "OH-EKO",
          startDate: new Date("2000-01-01"),
        },
      },
      engineHistory: {
        create: {
          engine: {
            create: {
              number: 1,
              manufacturer: "Continental",
              model: "O-470-R",
              type: "gasoline-combustion",
            },
          },
          startDate: new Date("2000-01-01"),
        },
      },
    },
    include: { registrations: true },
  });

  console.log("Aircraft created");

  const oulu = await prisma.location.create({
    data: {
      name: "Oulu Airport",
      country: "Finland",
      airfield: true,
      ICAO: "EFOU",
      coordinates: "64.92936320104971, 25.357340596110667",
    },
  });

  console.log("Location created");

  const cf119 = await prisma.equipment.create({
    data: {
      name: "Crossfire 119",
      make: "Icarus",
      model: "Crossfire 2",
      size: 119,
    },
  });

  console.log("Equipment created");

  await prisma.skydive.create({
    data: {
      jumpNumber: 1,
      userId: me.id,
      date: new Date("2024-06-15"),
      locationId: oulu.id,
      aircraftRegistrationId: aircraft.registrations[0]!.id,
      equipmentId: cf119.id,
      altitude: 4000,
      freefall: 55,
      formationSize: 1,
      staticLine: false,
      comment: "Test",
    },
  });

  console.log("Example skydive created");

  console.log("Database seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
