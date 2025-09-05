import NextAuth, { type NextAuthOptions, getServerSession } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { prisma } from "@/lib/db";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  pages: {
    signIn: "/signin",
  },
  providers: [
    // Email magic links using Resend
    EmailProvider({
      async sendVerificationRequest({ identifier, url }) {
        const from = process.env.RESEND_FROM_EMAIL || "SaaS <noreply@example.com>";
        try {
          await resend.emails.send({
            from,
            to: identifier,
            subject: "Your sign-in link",
            text: `Sign in to your account: ${url}`,
          });
        } catch (err) {
          console.error("Resend error", err);
          throw err;
        }
      },
    }),
    // OAuth providers (optional)
    GithubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      allowDangerousEmailAccountLinking: true,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || "",
      clientSecret: process.env.GOOGLE_SECRET || "",
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      // Create a personal team on first sign-in
      const team = await prisma.team.create({ data: { name: `${user.name ?? "Personal"} Team` } });
      await prisma.membership.create({ data: { userId: user.id, teamId: team.id, role: "OWNER" } });
    },
  },
};

// next-auth v4 does not provide server-side auth/signIn/signOut helpers
// like v5. Expose a small wrapper for server usage.
export async function auth() {
  return getServerSession(authOptions);
}

// Route handlers should import `authOptions` and create a handler:
//   const handler = NextAuth(authOptions)
//   export { handler as GET, handler as POST }
