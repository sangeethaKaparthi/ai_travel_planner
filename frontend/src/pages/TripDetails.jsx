import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utilis/api";
import { toast } from "react-hot-toast";

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);

  const fetchTrip = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get(
        `/trips/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTrip(response.data);
    } catch (error) {
      toast.error("Failed to load trip");
    }
  };

  useEffect(() => {
    fetchTrip();
  }, []);

  if (!trip) {
    return (
      <div className="text-white p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-8">

        <div className="flex justify-end mb-6">
            <button
                onClick={() => navigate("/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md text-sm transition"
            >
                ← Back
            </button>
        </div>

        <h1 className="text-4xl font-bold mb-4">
          {trip.destination}
        </h1>

        <p className="mb-8">
          {trip.durationDays} Days •{" "}
          {trip.budgetTier} Budget
        </p>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Budget
          </h2>

          <div className="bg-slate-900 p-5 rounded-xl">
            <p>
              Transport: ₹
              {trip.estimatedBudget?.transport}
            </p>

            <p>
              Accommodation: ₹
              {trip.estimatedBudget?.accommodation}
            </p>

            <p>
              Food: ₹
              {trip.estimatedBudget?.food}
            </p>

            <p>
              Activities: ₹
              {trip.estimatedBudget?.activities}
            </p>

            <p className="font-bold">
              Total: ₹
              {trip.estimatedBudget?.total}
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Itinerary
          </h2>

          {trip.itinerary?.map((day) => (
            <div
              key={day.dayNumber}
              className="bg-slate-900 p-5 rounded-xl mb-5"
            >
             <div className="flex justify-between items-center mb-3">
  <h3 className="text-xl font-bold">
    Day {day.dayNumber}
  </h3>

  <button
    onClick={async () => {
      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await api.post(
          `/trips/${trip._id}/regenerate-day`,
          {
            dayNumber:
              day.dayNumber,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        toast.success(
          "Day Regenerated"
        );

        fetchTrip();

      } catch {
        toast.error(
          "Failed"
        );
      }
    }}
    className="bg-yellow-600 px-3 py-1 rounded"
  >
    🔄 Regenerate
  </button>
</div>

              {day.activities.map((activity) => (
                <div
  key={activity._id}
  className="border-b border-slate-700 py-3"
>
  <div className="flex justify-between">
    <h4 className="font-semibold">
      {activity.title}
    </h4>

    <button
      onClick={async () => {
        try {

          const token =
            localStorage.getItem(
              "token"
            );

          await api.delete(
            `/trips/${trip._id}/activity/${activity._id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          toast.success(
            "Activity Removed"
          );

          fetchTrip();

        } catch {
          toast.error(
            "Failed"
          );
        }
      }}
      className="text-red-500"
    >
      ❌
    </button>
  </div>

  <p className="text-slate-400">
    {activity.description}
  </p>

  <p>
    ₹{activity.estimatedCostINR}
  </p>
</div>
              ))}
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Packing List
          </h2>

          <div className="bg-slate-900 p-5 rounded-xl">
            {trip.packingList?.map((item) => (
  <div
    key={item._id}
    className="flex items-center gap-3 py-2"
  >
    <input
      type="checkbox"
      checked={item.isPacked}
      onChange={async () => {
        try {
          const token =
            localStorage.getItem(
              "token"
            );

          await api.patch(
            `/trips/${trip._id}/packing/${item._id}`,
            {},
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          fetchTrip();

        } catch {
          toast.error(
            "Failed"
          );
        }
      }}
    />

    <span>
      {item.item}
    </span>
  </div>
))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default TripDetails;