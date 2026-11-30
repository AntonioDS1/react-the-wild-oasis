import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export const useCreateBooking = () => {
  const qClient = useQueryClient();

  const { mutate: mutateCreateBooking, isPending: isCreatingBooking } =
    useMutation({
      mutationKey: ["bookings"],
      mutationFn: ({ newBooking, newGuestData }) =>
        createBooking(newBooking, newGuestData),
      onSuccess: (data) => {
        toast.success(
          `Booking for ${data.guest.full_name} created succesfully`,
        );
        qClient.invalidateQueries({ type: "active" });
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });

  return { mutateCreateBooking, isCreatingBooking };
};
