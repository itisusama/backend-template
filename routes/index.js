import express from "express";
import { getData, addData } from "../controllers/mainController.js";

const router = express.Router();

router.get("/", getData);
router.post("/add", addData);

export default router;
