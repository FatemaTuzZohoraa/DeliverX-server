const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDatabase } = require("./config/database");
const { attachCollections } = require("./middleware/collections");
const { initializeModels } = require("./models");
const { initializeControllers } = require("./controllers");

// Import routes
const userRoutes = require("./routes/users");
const parcelRoutes = require("./routes/parcels");
const paymentRoutes = require("./routes/payments");
const riderRoutes = require("./routes/riders");
const trackingRoutes = require("./routes/trackings");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Root endpoint
app.get("/", (req, res) => {
  res.send("zap is shifting shifting!");
});

// --- Vercel-safe initialization ---
// Store the init promise so every request can await it
let initPromise = null;
let innerRouter = null;

async function initialize() {
  const { collections } = await connectDatabase();
  console.log("Connected to MongoDB successfully");

  // Create a fresh router for all API routes
  const router = express.Router();

  // Attach collections middleware to this router
  router.use(attachCollections(collections));

  // Initialize models and controllers
  const models = initializeModels(collections);
  const controllers = initializeControllers(models, collections);

  // Register all routes on the router
  userRoutes(router, controllers);
  parcelRoutes(router, controllers);
  paymentRoutes(router, controllers);
  riderRoutes(router, controllers);
  trackingRoutes(router, controllers);

  innerRouter = router;
}

// Kick off initialization immediately
initPromise = initialize().catch((err) => {
  console.error("Initialization error:", err);
  initPromise = null;
});

// This middleware ensures init is done before routing any API request
app.use(async (req, res, next) => {
  try {
    // If init failed previously, retry
    if (!initPromise) {
      initPromise = initialize().catch((err) => {
        console.error("Initialization retry error:", err);
        initPromise = null;
        throw err;
      });
    }
    await initPromise;

    // Delegate to the initialized router
    if (innerRouter) {
      innerRouter(req, res, next);
    } else {
      res.status(503).json({ error: "Server is still initializing" });
    }
  } catch (err) {
    res.status(500).json({ error: "Server initialization failed" });
  }
});

// For local development
if (process.env.NODE_ENV !== "production") {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

// Export for Vercel serverless
module.exports = app;
