import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";

export default async function AttendancePage() {
  const session = await getServerSession(authOptions);
  const user = (session as any)?.user;
  if (!user) return <div>ログインしてください</div>;
  const records = user.role === "ADMIN"
    ? await prisma.attendanceRecord.findMany({ include:{employee:true}, orderBy:{workDate:"desc"}, take:100 })
    : await prisma.attendanceRecord.findMany({ where:{ employeeId:user.employeeId }, include:{employee:true}, orderBy:{workDate:"desc"}, take:100 });
  return <main><h1>勤怠一覧</h1><table><thead><tr><th>日付</th><th>社員</th><th>出勤</th><th>退勤</th></tr></thead><tbody>{records.map(r=><tr key={r.id}><td>{r.workDate.toISOString().slice(0,10)}</td><td>{r.employee.name}</td><td>{r.clockIn?.toLocaleTimeString("ja-JP")}</td><td>{r.clockOut?.toLocaleTimeString("ja-JP")}</td></tr>)}</tbody></table></main>;
}
