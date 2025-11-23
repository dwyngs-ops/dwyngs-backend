import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const { name, email, service, advance, details } = req.body;

    const orderId = Math.random().toString(36).substring(2, 10).toUpperCase();

    await Order.create({
        name,
        email,
        service,
        advance,
        details,
        orderId
    });

    res.json({ success: true, orderId });
});

export default router;
