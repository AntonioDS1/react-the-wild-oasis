import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCurrentUser } from "../../services/apiAuth";

export const useUpdateUser = () => {
  const qClient = useQueryClient();
  const { mutate: mutateUpdateUser, isPending: isUpdatingUser } = useMutation({
    mutationKey: ["user"],
    mutationFn: ({ password, fullName, avatar }) =>
      updateCurrentUser({ password, fullName, avatar }),
    onSuccess: (data) => {
      qClient.setQueryData(["user"], data?.user);
      toast.success(
        `Account of ${data?.user?.user_metadata?.fullName} succesfully updated`,
      );
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { mutateUpdateUser, isUpdatingUser };
};
