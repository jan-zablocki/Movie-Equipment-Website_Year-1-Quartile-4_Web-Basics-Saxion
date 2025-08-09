// File: index.js
// Importing the modules and initializing express
import express from 'express';
import cors from "cors";

import cameraRouter from "./routers/camera-router.js";
import microphoneRouter from "./routers/microphone-router.js";
import companyRouter from "./routers/company-router.js";
import testRouter from "./routers/test-router.js";
const app = express();
app.use(cors());

// Creating a port variable to listen on later
export const port = 3000;

// Implementing the use of J(a)SON in the backend
app.use(express.json());

// Support form encoded data from the browser
app.use(express.urlencoded({
    extended: true
}));

/*---------------- CALL FORWARDING ----------------*/

app.use("/companies", companyRouter);

app.use("/cameras", cameraRouter);

app.use("/microphones", microphoneRouter);

app.use("/test", testRouter);

/*--------------------- OTHER ---------------------*/

// Server setup, listening on port 3000 (port variable)
app.listen(port, function() {
    console.log(`Server listening on port ${port}!`);
});