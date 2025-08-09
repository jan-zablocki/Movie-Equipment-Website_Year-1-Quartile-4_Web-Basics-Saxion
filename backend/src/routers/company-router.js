// File: routers/camera-router.js
import express from "express";
import {
    createCompany,
    deleteCompany,
    getAllCompanies,
    getCompanyById,
    resetTable,
    updateCompany,
} from "../controllers/company-controller.js";

// Create a new router using express
const router = express.Router();

router.get("/", getAllCompanies);

router.get("/:id", getCompanyById);

router.post("/", createCompany);

router.put("/:id", updateCompany);

router.delete("/:id", deleteCompany);

router.patch("/", resetTable);

// A default export of the router
export default router;