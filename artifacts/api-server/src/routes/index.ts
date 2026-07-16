import { Router, type IRouter } from "express";
import healthRouter from "./health";
import menuRouter from "./menu";
import ratingsRouter from "./ratings";
import cateringRouter from "./catering";
import ordersRouter from "./orders";

const router: IRouter = Router();

router.use(healthRouter);
router.use(menuRouter);
router.use(ratingsRouter);
router.use(cateringRouter);
router.use(ordersRouter);

export default router;
