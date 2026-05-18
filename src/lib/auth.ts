import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: { email: { label: "email", type: "text" }, password: { label: "password", type: "password" } },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email }, include: { employee: true } });
        if (!user) return null;
        const ok = await compare(credentials.password, user.passwordHash);
        if (!ok) return null;
        return { id: user.id, email: user.email, role: user.role, employeeId: user.employeeId ?? undefined } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) { if (user) Object.assign(token, user); return token; },
    async session({ session, token }) { (session as any).user.id = token.id; (session as any).user.role = token.role; (session as any).user.employeeId = token.employeeId; return session; },
  },
  pages: { signIn: "/login" },
};
