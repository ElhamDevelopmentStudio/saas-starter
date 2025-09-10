import * as React from "react";

export function WelcomeEmail({ name }: { name?: string }) {
  return (
    <div>
      <h1>Welcome{ name ? `, ${name}` : "" } 👋</h1>
      <p>Thanks for trying the SaaS Starter Kit. You're all set!</p>
    </div>
  );
}

