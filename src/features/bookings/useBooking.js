import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router";

export const useBooking = () => {
  const { bookingId } = useParams();

  const { data, isPending, error, isError } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => getBooking(bookingId),
    retry: false,
  });

  return { data, isPending, error, isError };
};
