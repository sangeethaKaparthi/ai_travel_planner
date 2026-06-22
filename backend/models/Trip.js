const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    durationDays: {
      type: Number,
      required: true,
    },

    budgetTier: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    interests: [
      {
        type: String,
      },
    ],

    itinerary: [
      {
        dayNumber: Number,
        activities: [
          {
            title: String,
            description: String,
            estimatedCostINR: Number,
          },
        ],
      },
    ],

    hotels: [
      {
        name: String,
        estimatedCostNightINR: Number,
      },
    ],

    estimatedBudget: {
      transport: Number,
      accommodation: Number,
      food: Number,
      activities: Number,
      total: Number,
    },

    packingList: [
      {
        item: String,
        isPacked: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);