import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export const useCheckout = () => {
  const qClient = useQueryClient();

  const { mutate: mutateCheckedOut, isPending: isCheckingOut } = useMutation({
    mutationKey: ["bookings"],
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),
    onSuccess: (data) => {
      toast.success(
        `${data?.Guests?.full_name} has been succesfully checked out`,
      );
      qClient.invalidateQueries({ type: "active" });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { mutateCheckedOut, isCheckingOut };
};
