import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../../services/apiAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const useLogout = () => {
  const qClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: mutateLogout, isPending: isLoggingOut } = useMutation({
    mutationKey: ["user"],
    mutationFn: () => logout(),
    onSuccess: () => {
      qClient.setQueryData(["user"], null);
      toast.success("Succesfully logged out");
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return { mutateLogout, isLoggingOut };
};
