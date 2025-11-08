import { Router } from "express";
import { checkout, getOrders } from "../controllers/orderController.js";

const router = Router();

router.post("/", checkout);
router.get("/", getOrders);

export default router;
