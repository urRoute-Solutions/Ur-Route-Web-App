import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function generateSeats(tripId: string, totalSeats: number, priceMinor: number, seatType: "SEATER" | "SLEEPER") {
  const seats = [];
  const half = Math.ceil(totalSeats / 2);

  for (let i = 1; i <= totalSeats; i++) {
    const isUpper = i > half;
    const num = isUpper ? i - half : i;
    const prefix = seatType === "SLEEPER" ? (isUpper ? "U" : "L") : "S";
    seats.push({
      tripId,
      label: `${prefix}${num}`,
      deck: isUpper ? ("UPPER" as const) : ("LOWER" as const),
      priceMinor,
      isBooked: i <= 5, // Mark first 5 seats booked as sample
      isLadies: i % 7 === 0,
    });
  }
  return seats;
}

async function main() {
  console.log("Creating Coimbatore <-> Chennai routes and trips...");

  // Find or create active operator
  let operator = await prisma.operator.findFirst({ where: { status: "ACTIVE" } });
  if (!operator) {
    throw new Error("No active operator found");
  }

  // 1. Coimbatore -> Chennai Route
  let routeCbeChe = await prisma.route.findFirst({
    where: { origin: { equals: "Coimbatore", mode: "insensitive" }, destination: { equals: "Chennai", mode: "insensitive" } },
  });

  if (!routeCbeChe) {
    routeCbeChe = await prisma.route.create({
      data: {
        operatorId: operator.id,
        origin: "Coimbatore",
        destination: "Chennai",
        distanceKm: 505,
        durationMin: 540,
        departureTime: "20:30",
        arrivalTime: "05:30",
        basePriceMinor: 75000,
        availableFrom: new Date(),
        availableUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        boardingPoints: [
          { name: "Gandhipuram", landmark: "Coimbatore Central", time: "20:30" },
          { name: "KMCH / Hope College", landmark: "Avinashi Road", time: "21:00" },
        ],
        droppingPoints: [
          { name: "Koyambedu Bus Stand", landmark: "CMBT", time: "05:30" },
          { name: "Guindy", landmark: "Guindy MRTS", time: "05:50" },
        ],
      },
    });
    console.log("Created route Coimbatore -> Chennai");
  }

  // 2. Chennai -> Coimbatore Route
  let routeCheCbe = await prisma.route.findFirst({
    where: { origin: { equals: "Chennai", mode: "insensitive" }, destination: { equals: "Coimbatore", mode: "insensitive" } },
  });

  if (!routeCheCbe) {
    routeCheCbe = await prisma.route.create({
      data: {
        operatorId: operator.id,
        origin: "Chennai",
        destination: "Coimbatore",
        distanceKm: 505,
        durationMin: 540,
        departureTime: "21:00",
        arrivalTime: "06:00",
        basePriceMinor: 75000,
        availableFrom: new Date(),
        availableUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        boardingPoints: [
          { name: "Koyambedu Bus Stand", landmark: "CMBT", time: "21:00" },
          { name: "Tambaram", landmark: "Tambaram Station", time: "21:45" },
        ],
        droppingPoints: [
          { name: "Gandhipuram", landmark: "Coimbatore Central", time: "06:00" },
          { name: "RS Puram", landmark: "RS Puram Bus Stop", time: "06:20" },
        ],
      },
    });
    console.log("Created route Chennai -> Coimbatore");
  }

  const routes = [routeCbeChe, routeCheCbe];
  const busTypes = [
    { name: "UrRoute Premium AC Sleeper (2+1)", seatType: "SLEEPER" as const, layout: "2+1", totalSeats: 36, price: 79900 },
    { name: "KPN Express Multi-Axle Volvo", seatType: "SLEEPER" as const, layout: "2+1", totalSeats: 40, price: 85000 },
    { name: "UrRoute Superfast Seater", seatType: "SEATER" as const, layout: "2+2", totalSeats: 44, price: 49900 },
  ];

  let addedTrips = 0;
  // Seed trips for the next 30 days starting from TODAY (day 0)
  for (const r of routes) {
    for (let dayOffset = 0; dayOffset <= 30; dayOffset++) {
      for (let busIdx = 0; busIdx < busTypes.length; busIdx++) {
        const bus = busTypes[busIdx]!;
        const depHours = [7, 14, 21.5][busIdx]!;
        const hour = Math.floor(depHours);
        const min = (depHours % 1) * 60;

        const departureAt = new Date();
        departureAt.setDate(departureAt.getDate() + dayOffset);
        departureAt.setHours(hour, min, 0, 0);

        const arrivalAt = new Date(departureAt.getTime() + (r.durationMin || 540) * 60 * 1000);

        // Check if trip already exists
        const existing = await prisma.trip.findFirst({
          where: { routeId: r.id, departureAt },
        });

        if (!existing) {
          const trip = await prisma.trip.create({
            data: {
              operatorId: r.operatorId,
              routeId: r.id,
              busName: bus.name,
              seatType: bus.seatType,
              layout: bus.layout,
              totalSeats: bus.totalSeats,
              availableSeats: bus.totalSeats - 5,
              basePriceMinor: bus.price,
              departureAt,
              arrivalAt,
              amenities: ["AC", "Charging Port", "WiFi", "Water Bottle", "Reading Lamp", "Blanket"],
              status: "SCHEDULED",
            },
          });

          const seats = generateSeats(trip.id, bus.totalSeats, bus.price, bus.seatType);
          await prisma.seat.createMany({ data: seats, skipDuplicates: true });
          addedTrips++;
        }
      }
    }
  }

  console.log(`✅ Successfully added ${addedTrips} Coimbatore <-> Chennai trips for the next 30 days!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
