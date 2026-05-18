import Link from "next/link";
import { prisma } from "@/lib/prisma";
export default async function AdminEmployees(){
  const employees = await prisma.employee.findMany({orderBy:{employeeNumber:"asc"}});
  return <main><h1>社員一覧</h1><Link href="/admin/employees/new">新規登録</Link><ul>{employees.map(e=><li key={e.id}>{e.employeeNumber} - {e.name}</li>)}</ul></main>;
}
