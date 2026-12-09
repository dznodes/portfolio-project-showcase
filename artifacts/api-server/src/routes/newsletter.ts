import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, newsletterSubscribersTable } from "@workspace/db";
import {
  SubscribeNewsletterBody,
  SubscribeNewsletterResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/newsletter/subscribe", async (req, res): Promise<void> => {
  const parsed = SubscribeNewsletterBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ issues: parsed.error.issues }, "Invalid newsletter email");
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  const [existing] = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(eq(newsletterSubscribersTable.email, normalizedEmail));

  if (existing) {
    req.log.info({ subscriberId: existing.id }, "Existing newsletter subscriber");
    res.status(200).json(
      SubscribeNewsletterResponse.parse({
        id: existing.id,
        email: existing.email,
        alreadySubscribed: true,
        createdAt: existing.createdAt.toISOString(),
      }),
    );
    return;
  }

  const [created] = await db
    .insert(newsletterSubscribersTable)
    .values({ email: normalizedEmail })
    .returning();

  req.log.info({ subscriberId: created.id }, "Added newsletter subscriber");

  res.status(200).json(
    SubscribeNewsletterResponse.parse({
      id: created.id,
      email: created.email,
      alreadySubscribed: false,
      createdAt: created.createdAt.toISOString(),
    }),
  );
});

export default router;
