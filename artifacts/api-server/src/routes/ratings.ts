import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, menuItemsTable, ratingsTable } from "@workspace/db";
import {
  ListMenuItemRatingsParams,
  ListMenuItemRatingsResponse,
  CreateMenuItemRatingParams,
  CreateMenuItemRatingBody,
  CreateMenuItemRatingResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/menu-items/:id/ratings", async (req, res): Promise<void> => {
  const params = ListMenuItemRatingsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [menuItem] = await db
    .select({ id: menuItemsTable.id })
    .from(menuItemsTable)
    .where(eq(menuItemsTable.id, params.data.id));

  if (!menuItem) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  const rows = await db
    .select()
    .from(ratingsTable)
    .where(eq(ratingsTable.menuItemId, params.data.id))
    .orderBy(desc(ratingsTable.createdAt));

  res.json(ListMenuItemRatingsResponse.parse(rows));
});

router.post("/menu-items/:id/ratings", async (req, res): Promise<void> => {
  const params = CreateMenuItemRatingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = CreateMenuItemRatingBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [menuItem] = await db
    .select({ id: menuItemsTable.id })
    .from(menuItemsTable)
    .where(eq(menuItemsTable.id, params.data.id));

  if (!menuItem) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  const [rating] = await db
    .insert(ratingsTable)
    .values({
      menuItemId: params.data.id,
      name: body.data.name,
      stars: Math.round(body.data.stars),
      comment: body.data.comment ?? null,
    })
    .returning();

  req.log.info({ menuItemId: params.data.id }, "Created menu item rating");
  res.status(201).json(CreateMenuItemRatingResponse.parse(rating));
});

export default router;
