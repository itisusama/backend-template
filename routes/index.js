import express from "express";
import { statement } from "../controllers/mainController.js";

const router = express.Router();

router.get("/", statement );

export default router;