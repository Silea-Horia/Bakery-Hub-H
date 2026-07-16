import { Router, type IRouter } from "express";
import { and, eq, sql } from "drizzle-orm";
import { db, menuItemsTable, ratingsTable, menuCategoryValues } from "@workspace/db";
import {
  ListMenuCategoriesResponse,
  ListMenuItemsQueryParams,
  ListMenuItemsResponse,
  GetMenuItemParams,
  GetMenuItemResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const CATEGORY_LABELS: Record<(typeof menuCategoryValues)[number], string> = {
  pastries: "Pastries",
  breads: "Breads",
  cakes: "Cakes",
  cookies: "Cookies",
  beverages: "Beverages",
  specialty: "Specialty",
};

function toMenuItemResponse(row: {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  imageUrl: string;
  isFeatured: boolean;
  createdAt: Date;
  avgRating: string | number | null;
  ratingCount: string | number | null;
}) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    price: Number(row.price),
    imageUrl: row.imageUrl,
    isFeatured: row.isFeatured,
    createdAt: row.createdAt,
    avgRating: Number(Number(row.avgRating ?? 0).toFixed(2)),
    ratingCount: Number(row.ratingCount ?? 0),
  };
}

router.get("/menu-categories", async (req, res): Promise<void> => {
  const rows = await db
    .select({
      category: menuItemsTable.category,
      itemCount: sql<string>`count(${menuItemsTable.id})`,
    })
    .from(menuItemsTable)
    .groupBy(menuItemsTable.category);

  const counts = new Map(rows.map((r) => [r.category, Number(r.itemCount)]));

  const summaries = menuCategoryValues.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    itemCount: counts.get(category) ?? 0,
  }));

  req.log.info({ count: summaries.length }, "Listed menu categories");
  res.json(ListMenuCategoriesResponse.parse(summaries));
});

router.get("/menu-items", async (req, res): Promise<void> => {
  const query = ListMenuItemsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const conditions = [];
  if (query.data.category) {
    conditions.push(eq(menuItemsTable.category, query.data.category));
  }
  if (query.data.featured !== undefined) {
    conditions.push(eq(menuItemsTable.isFeatured, query.data.featured));
  }

  const rows = await db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      category: menuItemsTable.category,
      description: menuItemsTable.description,
      price: menuItemsTable.price,
      imageUrl: menuItemsTable.imageUrl,
      isFeatured: menuItemsTable.isFeatured,
      createdAt: menuItemsTable.createdAt,
      avgRating: sql<string>`coalesce(avg(${ratingsTable.stars}), 0)`,
      ratingCount: sql<string>`count(${ratingsTable.id})`,
    })
    .from(menuItemsTable)
    .leftJoin(ratingsTable, eq(ratingsTable.menuItemId, menuItemsTable.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .groupBy(menuItemsTable.id)
    .orderBy(menuItemsTable.id);

  req.log.info({ count: rows.length }, "Listed menu items");
  res.json(ListMenuItemsResponse.parse(rows.map(toMenuItemResponse)));
});

router.get("/menu-items/:id", async (req, res): Promise<void> => {
  const params = GetMenuItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      category: menuItemsTable.category,
      description: menuItemsTable.description,
      price: menuItemsTable.price,
      imageUrl: menuItemsTable.imageUrl,
      isFeatured: menuItemsTable.isFeatured,
      createdAt: menuItemsTable.createdAt,
      avgRating: sql<string>`coalesce(avg(${ratingsTable.stars}), 0)`,
      ratingCount: sql<string>`count(${ratingsTable.id})`,
    })
    .from(menuItemsTable)
    .leftJoin(ratingsTable, eq(ratingsTable.menuItemId, menuItemsTable.id))
    .where(eq(menuItemsTable.id, params.data.id))
    .groupBy(menuItemsTable.id);

  if (!row) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  res.json(GetMenuItemResponse.parse(toMenuItemResponse(row)));
});

export default router;
