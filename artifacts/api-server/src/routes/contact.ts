import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ issues: parsed.error.issues }, "Invalid contact submission");
    res.status(400).json({ error: "Please provide a valid name, email, and message (at least 10 characters)." });
    return;
  }

  const [saved] = await db
    .insert(contactMessagesTable)
    .values({
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      message: parsed.data.message.trim(),
    })
    .returning();

  req.log.info({ contactId: saved.id }, "Saved contact inquiry");

  res.status(201).json(
    SubmitContactResponse.parse({
      id: saved.id,
      name: saved.name,
      email: saved.email,
      createdAt: saved.createdAt.toISOString(),
    }),
  );
});

export default router;
