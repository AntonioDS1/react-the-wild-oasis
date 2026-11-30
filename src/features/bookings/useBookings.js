import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useURL } from "../../hooks/useURL";
import { PAGE_SIZE } from "../../utils/config";

export const useBookings = () => {
  const { getFromUrl } = useURL();

  const qClient = useQueryClient();

  // FILTERING

  const filterField = "status";
  const filterValue = getFromUrl(filterField);
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: filterField, value: filterValue };

  // SORTING

  const sortByRaw = getFromUrl("sort") || "start_date-asc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy = { field, direction };

  // PAGINATION

  const page = Number(getFromUrl("page") || 1);

  const {
    data: { data, count } = {},
    isPending,
    error,
    isError,
  } = useQuery({
    queryKey: ["bookings", filter, sortBy, page],
    queryFn: () => getBookings({ filter, sortBy, page }),
  });

  const pageCount = Math.ceil((count || 0) / PAGE_SIZE);

  if (page < pageCount) {
    qClient
      .query({
        queryKey: ["bookings", filter, sortBy, page + 1],
        queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
      })
      .catch(() => {});
  }

  if (page > 0) {
    qClient
      .query({
        queryKey: ["bookings", filter, sortBy, page - 1],
        queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
      })
      .catch(() => {});
  }

  return { data, count, isPending, error, isError };
};
