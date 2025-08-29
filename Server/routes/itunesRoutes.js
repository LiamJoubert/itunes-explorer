import express from "express";
import { searchiTunes } from "../controllers/itunesController.js";
import { staticAuth } from "../middleware/staticAuth.js";

/*
Our router to handle our iTunes search request. Uses StaticAuth middleware to verify the 
JWT Token */

const router = express.Router();

router.get("/search", staticAuth, searchiTunes);

export default router;
