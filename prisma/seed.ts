import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("password123", 10);

  const employee = await prisma.employee.upsert({
    where: { email: "employee@example.com" },
    update: {
      name: "一般社員",
      employeeNumber: "E001",
      employmentType: "FULL_TIME",
      hireDate: new Date("2024-04-01T00:00:00.000Z"),
      withholdingType: "甲",
      isActive: true,
    },
    create: {
      name: "一般社員",
      employeeNumber: "E001",
      email: "employee@example.com",
      employmentType: "FULL_TIME",
      hireDate: new Date("2024-04-01T00:00:00.000Z"),
      withholdingType: "甲",
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: { passwordHash, role: "ADMIN" },
    create: {
      email: "admin@example.com",
      passwordHash,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "employee@example.com" },
    update: { passwordHash, role: "EMPLOYEE", employeeId: employee.id },
    create: {
      email: "employee@example.com",
      passwordHash,
      role: "EMPLOYEE",
      employeeId: employee.id,
    },
  });

  console.log("Seed data created/updated.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
