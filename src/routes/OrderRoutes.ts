import express from "express";
import {validate} from "../middleware/validate.js";
import {
    createOrder,
    deleteOrderByItemId, getAllOrders,
    getOrdersByUserId
} from "../controller/OrderController.js";
import {CreateOrderSchema} from "../dto/OrderDto.js";

const router = express.Router();

router.get("/all", getAllOrders)
router.post("/new-order", validate(CreateOrderSchema), createOrder)
router.get("/by-user/:userId", getOrdersByUserId)
router.patch("/remove-item/:itemId", deleteOrderByItemId)


export default router;