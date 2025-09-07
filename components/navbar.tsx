import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/signout-button";
import { auth } from "@/lib/auth";

export async function Navbar() {
  const session = await auth();
  return (
    <nav className="flex items-center justify-between py-4">
      <div className="flex items-center gap-6">
        <Link href="/" className="font-semibold">SaaS Starter</Link>
        <Link href="/pricing" className="text-sm text-zinc-600 dark:text-zinc-300">Pricing</Link>
        {session ? (
          <Link href="/dashboard" className="text-sm text-zinc-600 dark:text-zinc-300">Dashboard</Link>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {session ? (
          <>
            <Link href="/settings" className="text-sm text-zinc-600 dark:text-zinc-300">Settings</Link>
            <SignOutButton />
          </>
        ) : (
          <Link href="/signin" className="text-sm text-zinc-600 dark:text-zinc-300">Sign in</Link>
        )}
        <ThemeToggle />
      </div>
    </nav>
  );
}
