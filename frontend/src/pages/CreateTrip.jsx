import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utilis/api";

const CreateTrip = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: "",
    durationDays: "",
    budgetTier: "Medium",
    interests: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.post(
        "/trips/generate",
        {
          destination: formData.destination,
          durationDays: Number(formData.durationDays),
          budgetTier: formData.budgetTier,
          interests: formData.interests
            .split(",")
            .map((item) => item.trim()),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Trip Generated Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to generate trip"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="flex justify-end mb-6">
            <button
                onClick={() => navigate("/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md text-sm transition"
            >
                ← Back
            </button>
        </div>

        <h1 className="text-3xl font-bold text-center mb-2">
          Generate AI Trip
        </h1>

        <p className="text-center text-slate-400 mb-8">
          Tell us your preferences and let AI
          create your perfect itinerary.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>
            <label className="block mb-2 text-sm">
              Destination
            </label>

            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
              placeholder="Goa"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Duration (Days)
            </label>

            <input
              type="number"
              name="durationDays"
              value={formData.durationDays}
              onChange={handleChange}
              required
              min="1"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Budget Tier
            </label>

            <select
              name="budgetTier"
              value={formData.budgetTier}
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
            >
              <option value="Low">Low</option>
              <option value="Medium">
                Medium
              </option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Interests
            </label>

            <input
              type="text"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="Beach, Food, Adventure"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
            />

            <p className="text-xs text-slate-400 mt-2">
              Separate interests with commas
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 font-semibold"
          >
            {loading
              ? "Generating Trip..."
              : "Generate Trip"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateTrip;