import { Router } from "express";
import {
  getCart,
  addToCart,
  updateCart,
  deleteCartItem
} from "../controllers/cartController.js";

const router = Router();

router.get("/", getCart);
router.post("/", addToCart);
router.put("/:id", updateCart);
router.delete("/:id", deleteCartItem);

export default router;
