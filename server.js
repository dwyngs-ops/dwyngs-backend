import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import contactRoute from "./routes/contact.js";
import orderRoute from "./routes/order.js";
import reviewsRoute from "./routes/reviews.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/contact", contactRoute);
app.use("/api/order", orderRoute);
app.use("/api/reviews", reviewsRoute);

// DB Connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => res.send("Backend Running"));

app.listen(5000, () => console.log("Server running on port 5000"));
