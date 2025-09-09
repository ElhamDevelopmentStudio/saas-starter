import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = (await headers()).get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !webhookSecret) return new NextResponse("Missing signature", { status: 400 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error(err);
    return new NextResponse("Invalid signature", { status: 400 });
  }

  try {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as any;
        const customerId = sub.customer as string;
        await prisma.subscription.upsert({
          where: { subscriptionId: sub.id },
          create: {
            teamId: "pending-team-link", // TODO: link to team via metadata mapping
            customerId,
            subscriptionId: sub.id,
            priceId: sub.items.data[0]?.price?.id ?? "",
            status: sub.status,
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
          },
          update: {
            status: sub.status,
            priceId: sub.items.data[0]?.price?.id ?? "",
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
          },
        });
        break;
      }
      default:
        // Handle other events as needed
        break;
    }
  } catch (e) {
    console.error("Webhook handler failed", e);
    return new NextResponse("Webhook error", { status: 500 });
  }

  return NextResponse.json({ received: true });
}

export const runtime = "edge"; // faster webhook verification

