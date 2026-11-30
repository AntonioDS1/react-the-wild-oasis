import { useQuery } from "@tanstack/react-query";
import { useURL } from "../../hooks/useURL";
import { getStaysAfterDate } from "../../services/apiBookings";
import { subDays } from "date-fns";

export const useRecentStays = () => {
  const { getFromUrl } = useURL();
  const last = getFromUrl("last");
  const numDays = Number(last) || 7;

  const date =
    last === "all" ? "all" : subDays(new Date(), numDays).toISOString();

  const { data, error, isError, isPending } = useQuery({
    queryKey: ["recentStays", `Last-${last}-days-Bookings`],
    queryFn: () => getStaysAfterDate(date),
  });

  const confirmedStays = data?.filter(
    (stay) => stay.status === "checked-in" || stay.status === "checked-out",
  );

  return { confirmedStays, error, isError, isPending };
};
