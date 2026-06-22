const addActivity = async (
  dayNumber,
  title,
  description,
  estimatedCostINR
) => {

  const token =
    localStorage.getItem("token");

  await api.post(
    `/trips/${trip._id}/activity`,
    {
      dayNumber,
      title,
      description,
      estimatedCostINR,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  refreshTrip();
};

const removeActivity = async (
  activityId
) => {

  const token =
    localStorage.getItem("token");

  await api.delete(
    `/trips/${trip._id}/activity/${activityId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  refreshTrip();
};

const regenerateDay = async (
  dayNumber
) => {

  const token =
    localStorage.getItem("token");

  await api.post(
    `/trips/${trip._id}/regenerate-day`,
    {
      dayNumber,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  refreshTrip();
};