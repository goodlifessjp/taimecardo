import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);
  if ((session as any)?.user?.role !== "ADMIN") return NextResponse.json({error:"forbidden"},{status:403});
  return NextResponse.json(await prisma.employee.findMany({ orderBy:{employeeNumber:"asc"} }));
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if ((session as any)?.user?.role !== "ADMIN") return NextResponse.json({error:"forbidden"},{status:403});
  const b = await req.json();
  const e = await prisma.employee.create({ data: { ...b, hireDate: new Date(b.hireDate), resignationDate: b.resignationDate ? new Date(b.resignationDate) : null } });
  return NextResponse.json(e);
}
