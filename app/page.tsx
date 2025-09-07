import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="py-16">
      <section className="text-center space-y-6 py-20">
        <p className="text-3xl">🚀 SaaS Starter Kit</p>
        <h1 className="text-4xl md:text-6xl font-bold">
          Launch Your Next SaaS in Minutes
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
          A modern, production-ready boilerplate with authentication, billing, dashboard, API, email, and deployment — everything you need to kickstart your next SaaS.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/signin"
            className="inline-flex h-10 items-center rounded-md bg-black px-4 text-sm font-medium text-white hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            Get Started
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-10 items-center rounded-md border border-zinc-300 px-4 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            View Pricing
          </Link>
        </div>
      </section>
    </main>
  );
}
