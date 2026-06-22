import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utilis/api";
import { toast } from "react-hot-toast";

const Dashboard = () => {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await api.get("/trips", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTrips(response.data);
    } catch (error) {
      toast.error("Failed to load trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            AI Travel Planner
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-1 rounded-lg"
          >
            Logout
          </button>
        </div>

        <button
          onClick={() => navigate("/create-trip")}
          className="bg-blue-600 px-5 py-3 rounded-xl mb-8"
        >
          Generate New Trip
        </button>

        {loading ? (
          <p>Loading...</p>
        ) : trips.length === 0 ? (
          <p>No trips found</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800"
              >
                <h2 className="text-xl font-bold mb-2">
                  {trip.destination}
                </h2>

                <p>
                  Duration: {trip.durationDays} Days
                </p>

                <p>
                  Budget: {trip.budgetTier}
                </p>

                <div className="flex justify-center gap-4 mt-6">
  <button
    onClick={() =>
      navigate(`/trip/${trip._id}`)
    }
    className="bg-green-600 px-4 py-2 rounded-lg"
  >
    View Trip
  </button>

  <button
    onClick={async () => {
      try {
        const token =
          localStorage.getItem("token");

        await api.delete(
          `/trips/${trip._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        toast.success(
          "Trip Deleted"
        );

        fetchTrips();

      } catch {
        toast.error(
          "Delete Failed"
        );
      }
    }}
    className="bg-red-600 px-4 py-2 rounded-lg"
  >
    Delete
  </button>
</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;