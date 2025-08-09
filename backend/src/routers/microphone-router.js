// File: routers/camera-router.js
import express from "express";
import {
    createMicrophone,
    getAllMicrophones,
    getMicrophoneById,
    removeMicrophone,
    updateMicrophone,
    resetTable
} from "../controllers/microphone-controller.js";

// Create a new router using express
const router = express.Router();

//Returns all microphones from 'const microphones'
router.get("/", getAllMicrophones);

//Returns a microphone by specific ID. Returns an error is no microphone is found
router.get("/:id", getMicrophoneById);

//Post a new microphone in a json format
router.post("/", createMicrophone);

router.put("/:id", updateMicrophone);

router.delete("/:id", removeMicrophone);

router.patch("/", resetTable);

// A default export of the router
export default router;