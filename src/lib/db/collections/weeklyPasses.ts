import { getDb } from "@/lib/db/client";

const PASS_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

type WeeklyPassDoc = {
  _id: string;
  clerkUserId: string;
  paidAt: Date;
  expiresAt: Date;
};

let indexEnsured: Promise<string> | undefined;

async function weeklyPassesCollection() {
  const collection = (await getDb()).collection<WeeklyPassDoc>("weeklyPasses");
  indexEnsured ??= collection.createIndex({ clerkUserId: 1, expiresAt: -1 });
  await indexEnsured;
  return collection;
}

export async function recordWeeklyPass(data: {
  paymentId: string;
  clerkUserId: string;
  paidAt: Date;
}) {
  const collection = await weeklyPassesCollection();
  // A payment can grant access once, even if Dodo redelivers the webhook.
  await collection.updateOne(
    { _id: data.paymentId },
    {
      $setOnInsert: {
        clerkUserId: data.clerkUserId,
        paidAt: data.paidAt,
        expiresAt: new Date(data.paidAt.getTime() + PASS_DURATION_MS),
      },
    },
    { upsert: true },
  );
}

export async function getActiveWeeklyPassByClerkId(clerkUserId: string) {
  const collection = await weeklyPassesCollection();
  return collection.findOne(
    { clerkUserId, expiresAt: { $gt: new Date() } },
    { sort: { expiresAt: -1 } },
  );
}
