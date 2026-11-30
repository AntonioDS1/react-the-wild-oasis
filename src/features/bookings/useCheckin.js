import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export const useCheckin = () => {
  const qClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: mutateCheckedIn, isPending: isCheckingIn } = useMutation({
    mutationKey: ["bookings"],
    mutationFn: ({ bookingId, breakfast }) =>
      updateBooking(bookingId, {
        status: "checked-in",
        has_paid: true,
        ...breakfast,
      }),

    onSuccess: (data) => {
      toast.success(
        `${data?.Guests?.full_name} has been succesfully checked in`,
      );
      qClient.invalidateQueries({ type: "active" });
      navigate("/");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { mutateCheckedIn, isCheckingIn };
};
