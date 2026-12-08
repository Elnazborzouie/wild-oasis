import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateSettings } from "../../services/apiSettings";

export function useEditSettings() {
  const queryClient = useQueryClient();
  const { mutate: editSettings, isLoading: isEditing } = useMutation({
    mutationFn: updateSettings,
    onSuccess: () => {
      toast.success("setting successfully edited.");
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { editSettings, isEditing };
}
