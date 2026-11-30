import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";

export const useUser = () => {
  const {
    data: user,
    isPending: isGettingUser,
    error,
    isError,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () => getCurrentUser(),
  });

  return {
    user,
    isGettingUser,
    error,
    isError,
    isAuthenticated: user?.role === "authenticated",
  };
};
