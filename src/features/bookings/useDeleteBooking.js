import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export const useDeleteBooking = () => {
  const qClient = useQueryClient();

  const { mutate: mutateDeleteBooking, isPending: isDeletingBooking } =
    useMutation({
      mutationKey: ["bookings"],
      mutationFn: (id) => deleteBooking(id),
      onSuccess: (data) => {
        toast.success(
          `Booking of ${data?.Guests?.full_name} succesfully deleted`,
        );
        qClient.invalidateQueries({ type: "active" });
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  return { mutateDeleteBooking, isDeletingBooking };
};
