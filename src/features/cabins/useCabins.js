import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";
import { useURL } from "../../hooks/useURL";

export const useCabins = () => {
  const { getFromUrl } = useURL();

  // FILTERING

  const filterField = "discount";
  const filterValue = getFromUrl(filterField);
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : {
          field: filterField,
          value: filterValue === "with-discount" ? 1 : 0,
          method: filterValue === "with-discount" ? "gte" : "lte",
        };

  // SORTING

  const sortByRaw = getFromUrl("sort") || "name-asc";

  const [field, direction] = sortByRaw.split("-");

  const sortBy = { field, direction };

  // PAGINATION

  const { isPending, data, isError, error } = useQuery({
    queryKey: ["cabins", filter, sortBy],
    queryFn: () => getCabins({ filter, sortBy }),
  });

  return {
    isPending,
    data,
    isError,
    error,
  };
};
