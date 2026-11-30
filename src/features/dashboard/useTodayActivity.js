import { useQuery } from "@tanstack/react-query";
import { getStaysTodayActivity } from "../../services/apiBookings";

export const useTodayActivity = () => {
  const {
    data,
    error,
    isError,
    isPending: isLoadingTodayActivity,
  } = useQuery({
    queryFn: () => getStaysTodayActivity(),
    queryKey: ["todayActivity"],
  });

  return { data, error, isError, isLoadingTodayActivity };
};
