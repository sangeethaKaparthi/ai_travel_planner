const toggleItem = async (itemId) => {
  try {

    const token = localStorage.getItem("token");

    await api.patch(
      `/trips/${trip._id}/packing/${itemId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    refreshTrip();

  } catch (error) {
    toast.error("Failed");
  }
};