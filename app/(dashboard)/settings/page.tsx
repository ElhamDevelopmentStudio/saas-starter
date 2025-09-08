import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const session = await auth();
  if (!session) redirect("/signin");

  return (
    <main className="py-10 space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="text-zinc-600 dark:text-zinc-300">Manage your account, team, and billing.</p>
    </main>
  );
}

