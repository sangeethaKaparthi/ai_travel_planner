const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createTrip, getMyTrips, generateTrip, testGemini, 
  getTripById, deleteTrip, togglePackingItem, addActivity, 
  removeActivity, regenerateDay
} = require("../controllers/tripController");

router.post("/", auth, createTrip);
router.get("/", auth, getMyTrips)
router.post("/generate", auth, generateTrip);
router.get("/test-gemini", testGemini);
router.get("/:id", auth, getTripById);

router.delete("/:id", auth, deleteTrip);

router.patch(
  "/:tripId/packing/:itemId",
  auth,
  togglePackingItem
);
router.post(
  "/:tripId/activity",
  auth,
  addActivity
);

router.delete(
  "/:tripId/activity/:activityId",
  auth,
  removeActivity
);

router.post(
  "/:tripId/regenerate-day",
  auth,
  regenerateDay
);

module.exports = router;