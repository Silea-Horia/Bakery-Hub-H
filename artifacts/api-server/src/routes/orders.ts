import { Router, type IRouter } from "express";
import { eq, inArray } from "drizzle-orm";
import { db, menuItemsTable, ordersTable, orderItemsTable } from "@workspace/db";
import {
  CreateOrderBody,
  CreateOrderResponse,
  GetOrderParams,
  GetOrderResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/orders", async (req, res): Promise<void> => {
  const body = CreateOrderBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const menuItemIds = [...new Set(body.data.items.map((item) => item.menuItemId))];
  const menuItems = await db
    .select()
    .from(menuItemsTable)
    .where(inArray(menuItemsTable.id, menuItemIds));

  const menuItemById = new Map(menuItems.map((item) => [item.id, item]));
  const missingId = menuItemIds.find((id) => !menuItemById.has(id));
  if (missingId !== undefined) {
    res.status(400).json({ error: `Menu item ${missingId} does not exist` });
    return;
  }

  const lineItems = body.data.items.map((item) => {
    const menuItem = menuItemById.get(item.menuItemId)!;
    const unitPrice = Number(menuItem.price);
    const quantity = Math.round(item.quantity);
    const lineTotal = Number((unitPrice * quantity).toFixed(2));
    return {
      menuItemId: menuItem.id,
      itemName: menuItem.name,
      unitPrice,
      quantity,
      lineTotal,
    };
  });

  const subtotal = Number(
    lineItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
  );

  const order = await db.transaction(async (tx) => {
    const [createdOrder] = await tx
      .insert(ordersTable)
      .values({
        fullName: body.data.fullName,
        email: body.data.email,
        phone: body.data.phone,
        notes: body.data.notes ?? null,
        subtotal: String(subtotal),
      })
      .returning();

    const createdItems = await tx
      .insert(orderItemsTable)
      .values(
        lineItems.map((item) => ({
          orderId: createdOrder.id,
          menuItemId: item.menuItemId,
          itemName: item.itemName,
          unitPrice: String(item.unitPrice),
          quantity: item.quantity,
          lineTotal: String(item.lineTotal),
        })),
      )
      .returning();

    return { ...createdOrder, items: createdItems };
  });

  req.log.info({ orderId: order.id }, "Created order");

  res.status(201).json(
    CreateOrderResponse.parse({
      ...order,
      subtotal: Number(order.subtotal),
      items: order.items.map((item) => ({
        ...item,
        unitPrice: Number(item.unitPrice),
        lineTotal: Number(item.lineTotal),
      })),
    }),
  );
});

router.get("/orders/:id", async (req, res): Promise<void> => {
  const params = GetOrderParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [order] = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.id, params.data.id));

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  const items = await db
    .select()
    .from(orderItemsTable)
    .where(eq(orderItemsTable.orderId, order.id));

  res.json(
    GetOrderResponse.parse({
      ...order,
      subtotal: Number(order.subtotal),
      items: items.map((item) => ({
        ...item,
        unitPrice: Number(item.unitPrice),
        lineTotal: Number(item.lineTotal),
      })),
    }),
  );
});

export default router;
