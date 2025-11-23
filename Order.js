import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    name: String,
    email: String,
    service: String,
    advance: Number,
    details: String,
    orderId: String,
    date: { type: Date, default: Date.now }
});

export default mongoose.model("Order", OrderSchema);
