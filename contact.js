import express from "express";
import Contact from "../models/Contact.js";
import mailgun from "mailgun-js";

const router = express.Router();
const mg = mailgun({ apiKey: process.env.MG_KEY, domain: process.env.MG_DOMAIN });

router.post("/", async (req, res) => {
    const { name, email, message } = req.body;

    await Contact.create({ name, email, message });

    const data = {
        from: process.env.MG_FROM,
        to: "project@dwyngs.com",
        subject: "New Contact Message",
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    mg.messages().send(data, err => {
        if (err) return res.json({ success: false });
        res.json({ success: true });
    });
});

export default router;
