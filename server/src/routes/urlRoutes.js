import express from "express";
import { getAllUrls, redirectUrl, shortenUrl } from "../controllers/urlController.js";
const router = express.Router();

router.post("/api/shorten", shortenUrl);
router.get("/api/urls", getAllUrls);

router.get("/:shortCode", redirectUrl);

export default router;
