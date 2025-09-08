import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/signin");

  return (
    <main className="py-10">
      <h1 className="text-2xl font-semibold">Welcome, {session.user?.email}</h1>
      <p className="text-zinc-600 dark:text-zinc-300 mt-2">
        This is your dashboard. Hook up charts, usage, and billing here.
      </p>
    </main>
  );
}

