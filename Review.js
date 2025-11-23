import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
    name: String,
    rating: Number,
    message: String,
    date: { type: Date, default: Date.now }
});

export default mongoose.model("Review", ReviewSchema);
