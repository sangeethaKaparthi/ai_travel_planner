const Trip = require("../models/Trip");
const model = require("../services/geminiService");

const createTrip = async (req, res) => {
  try {
    const {
      destination,
      durationDays,
      budgetTier,
      interests,
    } = req.body;

    const trip = await Trip.create({
      userId: req.user.id,
      destination,
      durationDays,
      budgetTier,
      interests,
    });

    res.status(201).json(trip);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getMyTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.user.id,
    });

    res.json(trips);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};



const generateTrip = async (req, res) => {
  try {
    const {
      destination,
      durationDays,
      budgetTier,
      interests
    } = req.body;

    const prompt = `
Generate a ${durationDays}-day trip for ${destination}.

Budget: ${budgetTier}

Interests: ${interests.join(",")}

All costs must be in Indian Rupees (INR).

Return ONLY valid JSON.

{
  "itinerary": [
    {
      "dayNumber": 1,
      "activities": [
        {
          "title": "",
          "description": "",
          "estimatedCostINR": 0
        }
      ]
    }
  ],
  "hotels": [
    {
      "name": "",
      "estimatedCostNightINR": 0
    }
  ],
  "estimatedBudget": {
    "transport": 0,
    "accommodation": 0,
    "food": 0,
    "activities": 0,
    "total": 0
  },
  "packingList": [
    {
      "item": ""
    }
  ]
}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const tripData = JSON.parse(cleanedText);

    const trip = await Trip.create({
      userId: req.user.id,
      destination,
      durationDays,
      budgetTier,
      interests,
      itinerary: tripData.itinerary,
      hotels: tripData.hotels,
      estimatedBudget: tripData.estimatedBudget,
      packingList: tripData.packingList,
    });

    res.status(201).json(trip);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};

const testGemini = async (req, res) => {
  try {
    const result = await model.generateContent(
      "Give me 3 tourist places in Goa"
    );

    const response = result.response.text();

    res.json({
      response
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
};

const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    res.json(trip);
  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    res.json({
      message: "Trip deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

const togglePackingItem = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.tripId,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    const item = trip.packingList.id(req.params.itemId);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    item.isPacked = !item.isPacked;

    await trip.save();

    res.json(trip);

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

const addActivity = async (req, res) => {
  try {
    const { dayNumber, title, description, estimatedCostINR } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.tripId,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    const day = trip.itinerary.find(
      d => d.dayNumber === Number(dayNumber)
    );

    if (!day) {
      return res.status(404).json({
        message: "Day not found"
      });
    }

    day.activities.push({
      title,
      description,
      estimatedCostINR
    });

    await trip.save();

    res.status(200).json(trip);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

const removeActivity = async (req, res) => {
  try {

    const trip = await Trip.findOne({
      _id: req.params.tripId,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    let found = false;

    trip.itinerary.forEach(day => {

      const activity = day.activities.id(
        req.params.activityId
      );

      if (activity) {
        activity.deleteOne();
        found = true;
      }
    });

    if (!found) {
      return res.status(404).json({
        message: "Activity not found"
      });
    }

    await trip.save();

    res.json({
      message: "Activity removed successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

const regenerateDay = async (req, res) => {
  try {

    const { dayNumber } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.tripId,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    const prompt = `
Generate a NEW itinerary ONLY for Day ${dayNumber}
of a trip to ${trip.destination}.

Budget: ${trip.budgetTier}

Interests:
${trip.interests.join(",")}

Return ONLY JSON:

{
  "dayNumber": ${dayNumber},
  "activities": [
    {
      "title": "",
      "description": "",
      "estimatedCostINR": 0
    }
  ]
}
`;

    const result = await model.generateContent(
      prompt
    );

    const text = result.response.text();

    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const newDay = JSON.parse(cleanedText);

    const index = trip.itinerary.findIndex(
      day => day.dayNumber === Number(dayNumber)
    );

    if (index === -1) {
      return res.status(404).json({
        message: "Day not found"
      });
    }

    trip.itinerary[index] = newDay;

    await trip.save();

    res.json(trip);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};



module.exports = {
  createTrip, getMyTrips, generateTrip, testGemini, 
  getTripById, deleteTrip, togglePackingItem, addActivity, 
  removeActivity, regenerateDay
};