import { Router, type IRouter } from "express";
import { db, cateringRequestsTable } from "@workspace/db";
import {
  CreateCateringRequestBody,
  CreateCateringRequestResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/catering-requests", async (req, res): Promise<void> => {
  const body = CreateCateringRequestBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const eventDateStr = body.data.eventDate.toISOString().slice(0, 10);

  const [request] = await db
    .insert(cateringRequestsTable)
    .values({
      fullName: body.data.fullName,
      email: body.data.email,
      phone: body.data.phone,
      eventType: body.data.eventType,
      eventDate: eventDateStr,
      guestCount: Math.round(body.data.guestCount),
      budget: body.data.budget !== undefined ? String(body.data.budget) : null,
      itemsNote: body.data.itemsNote ?? null,
      message: body.data.message ?? null,
    })
    .returning();

  req.log.info({ id: request.id }, "Created catering request");

  res.status(201).json(
    CreateCateringRequestResponse.parse({
      ...request,
      budget: request.budget !== null ? Number(request.budget) : null,
    }),
  );
});

export default router;
