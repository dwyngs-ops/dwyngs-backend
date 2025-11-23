import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

router.get("/", async (_, res) => {
    const reviews = await Review.find().sort({ date: -1 });
    res.json(reviews);
});

router.post("/", async (req, res) => {
    const review = await Review.create(req.body);
    res.json({ success: true, review });
});

export default router;
