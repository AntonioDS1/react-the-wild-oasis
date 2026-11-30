import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../../services/apiAuth";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

export const useLogin = () => {
  const qClient = useQueryClient();

  const navigate = useNavigate();

  const { mutate: mutateLogin, isPending: isLoggingIn } = useMutation({
    mutationKey: ["users"],
    mutationFn: ({ email, password }) => login({ email, password }),
    onSuccess: (data) => {
      qClient.setQueryData(["user"], data.user);
      qClient.invalidateQueries({ type: "active" });
      toast.success("Succesfully logged in");
      navigate("/dashboard", { replace: true });
    },
    onError: () => {
      toast.error("Email or password are incorrect, please try again");
    },
  });

  return { mutateLogin, isLoggingIn };
};
