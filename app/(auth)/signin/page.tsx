import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  return (
    <main className="mx-auto max-w-md py-16">
      <h1 className="text-2xl font-semibold mb-6">Sign in</h1>
      {/* Email sign-in posts to NextAuth v4 email provider endpoint */}
      <form action="/api/auth/signin/email" method="post" className="space-y-4">
        <input type="hidden" name="callbackUrl" value="/dashboard" />
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>
        <Button type="submit" className="w-full">Continue with Email</Button>
      </form>
      <div className="my-6 h-px bg-zinc-200 dark:bg-zinc-800" />
      <div className="space-y-3">
        <form action="/api/auth/signin/github" method="post">
          <input type="hidden" name="callbackUrl" value="/dashboard" />
          <Button type="submit" variant="secondary" className="w-full">Continue with GitHub</Button>
        </form>
        <form action="/api/auth/signin/google" method="post">
          <input type="hidden" name="callbackUrl" value="/dashboard" />
          <Button type="submit" variant="secondary" className="w-full">Continue with Google</Button>
        </form>
      </div>
    </main>
  );
}
