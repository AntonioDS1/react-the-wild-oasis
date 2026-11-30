import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSetting } from "../../services/apiSettings";
import toast from "react-hot-toast";

export const useEditSetting = () => {
  const qClient = useQueryClient();
  const { mutate: mutateEditSetting, isPending: isEditingSetting } =
    useMutation({
      mutationKey: ["settings"],
      mutationFn: (newSetting) => updateSetting(newSetting),
      onSuccess: () => {
        toast.success("Setting succesfully updated");
        qClient.invalidateQueries({ queryKey: ["settings"] });
      },
      onError: (err) => toast.error(err.message),
    });

  return { mutateEditSetting, isEditingSetting };
};
