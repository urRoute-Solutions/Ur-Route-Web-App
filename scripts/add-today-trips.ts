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
      isBooked: i <= 5,
      isLadies: i % 7 === 0,
    });
  }
  return seats;
}

async function main() {
  let operator = await prisma.operator.findFirst({ where: { status: "ACTIVE" } });
  if (!operator) return;

  const routes = await prisma.route.findMany({
    where: {
      OR: [
        { origin: { equals: "Coimbatore", mode: "insensitive" }, destination: { equals: "Chennai", mode: "insensitive" } },
        { origin: { equals: "Chennai", mode: "insensitive" }, destination: { equals: "Coimbatore", mode: "insensitive" } },
      ],
    },
  });

  const now = new Date();
  for (const r of routes) {
    // Add 2 late night trips for TODAY (22:30, 23:30)
    for (const hour of [22, 23]) {
      const departureAt = new Date();
      departureAt.setHours(hour, 30, 0, 0);
      if (departureAt > now) {
        const arrivalAt = new Date(departureAt.getTime() + 9 * 60 * 60 * 1000);
        const existing = await prisma.trip.findFirst({ where: { routeId: r.id, departureAt } });
        if (!existing) {
          const trip = await prisma.trip.create({
            data: {
              operatorId: r.operatorId,
              routeId: r.id,
              busName: hour === 22 ? "UrRoute Night Rider Sleeper" : "KPN Royal AC Sleeper",
              seatType: "SLEEPER",
              layout: "2+1",
              totalSeats: 36,
              availableSeats: 30,
              basePriceMinor: 79900,
              departureAt,
              arrivalAt,
              amenities: ["AC", "Charging Port", "WiFi", "Water Bottle", "Blanket"],
              status: "SCHEDULED",
            },
          });
          const seats = generateSeats(trip.id, 36, 79900, "SLEEPER");
          await prisma.seat.createMany({ data: seats, skipDuplicates: true });
        }
      }
    }
  }
  console.log("Done adding today late night trips!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
