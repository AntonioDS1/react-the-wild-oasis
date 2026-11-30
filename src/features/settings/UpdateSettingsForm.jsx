import { useForm } from "react-hook-form";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import { useSettings } from "./useSettings";
import { useEditSetting } from "./useEditSetting";
import Spinner from "../../ui/Spinner";

function UpdateSettingsForm() {
  const { isPending, data: Settings, error: settingsError } = useSettings();

  const { register, formState } = useForm({
    values: Settings,
  });

  const { errors: settingsFormErrors } = formState;

  const { mutateEditSetting, isEditingSetting } = useEditSetting();

  const handleUpdate = (e, setting) => {
    const { value } = e.target;
    if (!value) return;
    mutateEditSetting({
      [setting]: value,
    });
  };

  if (isPending) return <Spinner />;

  if (settingsError) return <p>{settingsError.message}</p>;

  return (
    <Form>
      <FormRow
        label="Minimum nights/booking"
        error={settingsFormErrors?.min_bookings_len?.message}
      >
        <Input
          type="number"
          id="min-nights"
          {...register("min_bookings_len", {
            required: "This field is required",
          })}
          onBlur={(e) => handleUpdate(e, "min_bookings_len")}
          disabled={isEditingSetting}
        />
      </FormRow>
      <FormRow
        label="Maximum nights/booking"
        error={settingsFormErrors?.max_bookings_len?.message}
      >
        <Input
          type="number"
          id="max-nights"
          {...register("max_bookings_len", {
            required: "This field is required",
          })}
          onBlur={(e) => handleUpdate(e, "max_bookings_len")}
          disabled={isEditingSetting}
        />
      </FormRow>
      <FormRow
        label="Maximum guests/booking"
        error={settingsFormErrors?.max_num_of_guests?.message}
      >
        <Input
          type="number"
          id="max-guests"
          {...register("max_num_of_guests", {
            required: "This field is required",
          })}
          onBlur={(e) => handleUpdate(e, "max_num_of_guests")}
          disabled={isEditingSetting}
        />
      </FormRow>
      <FormRow
        label="Breakfast price"
        error={settingsFormErrors?.breakfast_price?.message}
      >
        <Input
          type="number"
          id="breakfast-price"
          {...register("breakfast_price", {
            required: "This field is required",
          })}
          onBlur={(e) => handleUpdate(e, "breakfast_price")}
          disabled={isEditingSetting}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
