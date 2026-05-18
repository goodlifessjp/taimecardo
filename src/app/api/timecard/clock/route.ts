import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!(session as any)?.user?.employeeId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { action, note } = await req.json();
  const employeeId = (session as any).user.employeeId as string;
  const now = new Date();
  const workDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const record = await prisma.attendanceRecord.upsert({
    where: { employeeId_workDate: { employeeId, workDate } },
    create: { employeeId, workDate },
    update: {},
  });
  const data: any = { note };
  if (action === "clockIn") data.clockIn = now;
  if (action === "clockOut") data.clockOut = now;
  if (action === "breakStart") data.breakStart = now;
  if (action === "breakEnd") data.breakEnd = now;
  const updated = await prisma.attendanceRecord.update({ where: { id: record.id }, data });
  return NextResponse.json(updated);
}
