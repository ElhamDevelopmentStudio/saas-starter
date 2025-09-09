export default function PricingPage() {
  return (
    <main className="py-16">
      <h1 className="text-3xl font-semibold text-center mb-10">Simple pricing</h1>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-xl font-semibold">Starter</h2>
          <p className="text-zinc-600 dark:text-zinc-300">$19/month</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>• All core features</li>
            <li>• Email auth</li>
            <li>• Community support</li>
          </ul>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-xl font-semibold">Scale</h2>
          <p className="text-zinc-600 dark:text-zinc-300">Usage-based</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>• Everything in Starter</li>
            <li>• Usage-based billing</li>
            <li>• Priority support</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

