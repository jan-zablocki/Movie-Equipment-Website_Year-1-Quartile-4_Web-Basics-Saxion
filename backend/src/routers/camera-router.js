// File: routers/camera-router.js
import express from "express";
import {
    createCamera,
    getAllCameras,
    getCameraById,
    removeCamera,
    updateCamera,
    resetTable,
} from "../controllers/camera-controller.js";


// Create a new router using express
const router = express.Router();

//Get all cameras
router.get("/", getAllCameras);

//Get a camera by id. Throws an error, if no camera is found with the provided id
router.get("/:id", getCameraById);


//Post a camera
router.post("/", createCamera);

//Update a camera by id. Throws an error, if no camera is found with the provided id
router.put("/:id", updateCamera);

//Deletes a camera by id. Throws an error, if no camera is found with the provided id
router.delete("/:id", removeCamera);

//Resets the whole table in the database. Intended for testing and demonstration
router.patch("/", resetTable);

// A default export of the router
export default router;