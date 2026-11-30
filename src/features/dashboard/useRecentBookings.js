import { useQuery } from "@tanstack/react-query";
import { useURL } from "../../hooks/useURL";
import { getBookingsAfterDate } from "../../services/apiBookings";
import { subDays } from "date-fns";

export const useRecentBookings = () => {
  const { getFromUrl } = useURL();
  const last = getFromUrl("last");
  const numDays = last === "all" ? 90 : Number(last);

  const date =
    last === "all" ? "all" : subDays(new Date(), numDays).toISOString();

  const { data, error, isError, isPending } = useQuery({
    queryKey: ["recentBookings", `Last-${last}-days-Bookings`],
    queryFn: () => getBookingsAfterDate(date),
  });

  return { data, error, isError, isPending, numDays };
};
