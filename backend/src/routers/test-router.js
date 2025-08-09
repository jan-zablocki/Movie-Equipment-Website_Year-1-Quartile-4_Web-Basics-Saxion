// File: routers/camera-router.js
import express from "express";
import {welcomeMessage} from "../controllers/test-router.js";


// Create a new router using express
const router = express.Router();

router.get('/welcomeMessage', welcomeMessage);


// A default export of the router
export default router;