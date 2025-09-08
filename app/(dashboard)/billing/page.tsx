"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function BillingPage() {
  const [loading, setLoading] = useState(false);
  return (
    <main className="py-10 space-y-6">
      <h1 className="text-2xl font-semibold">Billing</h1>
      <p className="text-zinc-600 dark:text-zinc-300">Manage your subscription.</p>
      <Button
        onClick={async () => {
          setLoading(true);
          const res = await fetch("/api/billing/checkout", { method: "POST" });
          const data = await res.json();
          if (data.url) window.location.href = data.url;
          setLoading(false);
        }}
        disabled={loading}
      >
        {loading ? "Redirecting..." : "Upgrade"}
      </Button>
    </main>
  );
}

