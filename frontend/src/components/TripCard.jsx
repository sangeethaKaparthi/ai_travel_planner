const handleDelete = async () => {
  try {
    const token = localStorage.getItem("token");

    await api.delete(
      `/trips/${trip._id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Trip Deleted");

    onDelete();

  } catch (error) {
    toast.error("Delete Failed");
  }
};