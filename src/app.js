import express from "express";
import cors from "cors";



const app = express();

app.use(express.json({
    limit: "16kb" // Reject requests larger than 16KB
}));


app.use(express.urlencoded({
    extended: true, // Allows nested objects in form data
    limit: "16kb"   // Maximum request size
}));

app.use(express.static("public"));

app.use(cors({

    origin:
        process.env.CORS_ORIGIN?.split(",") ||
        "http://localhost:5173",


    credentials: true,


    methods: [
        "GET",     // Read data
        "POST",    // Create data
        "PUT",     // Replace data
        "PATCH",   // Update data
        "HEAD",    // Metadata request
        "OPTIONS"  // Preflight request used by browsers
    ],

    // Allowed request headers
    allowedHeaders: [
        "Content-Type", // application/json
        "Authorization" // Bearer token
    ]
}));

import { healthCheckRouter } from "./routes/healthcheck.routes.js";

app.use("/api/v1/healthcheck", healthCheckRouter)

app.get("/", (req, res) => {
    res.send("welcome to basecampy");
});

/* =========================
   EXPORT APP
   ========================= */

// Export app so another file can:
// import app from "./app.js";
//
// and start the server using:
// app.listen(...)
export default app;