import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { signup } from "../../services/apiAuth";

export const useSignup = () => {
  const qClient = useQueryClient();

  const { mutate: mutateSignup, isPending: isCreatingUser } = useMutation({
    mutationKey: ["users"],
    mutationFn: (newUser) => signup(newUser),
    onSuccess: (data) => {
      console.log(data);
      toast.success(
        `Account for ${data?.user?.identities[0].identity_data?.fullName} succesfully created! Please verify the new account from the email address of the user`,
      );
      qClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log(error.message);
      toast.error(error.message);
    },
  });
  return { mutateSignup, isCreatingUser };
};
