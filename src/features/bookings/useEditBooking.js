import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export const useEditBooking = () => {
  const qClient = useQueryClient();

  const { mutate: mutateEditBooking, isPending: isUpdatingBooking } =
    useMutation({
      mutationKey: ["booking"],
      mutationFn: ({ id, obj }) => updateBooking(id, obj),
      onSuccess: (data) => {
        toast.success(
          `Booking of ${data?.guest?.full_name} succesfully updated`,
        );
        qClient.invalidateQueries({ type: "active" });
      },
      onError: (error) => toast.error(error.message),
    });

  return { mutateEditBooking, isUpdatingBooking };
};
