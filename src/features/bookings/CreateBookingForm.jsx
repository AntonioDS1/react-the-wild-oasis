import { Controller, useForm } from "react-hook-form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import { useState } from "react";
import DatePicker from "react-datepicker";
import { returnCountryFlag } from "../../services/apiCountryFlag";
import Textarea from "../../ui/Textarea";
import { useCreateBooking } from "./useCreateBooking";
import { differenceInCalendarDays, format } from "date-fns";
import { useCabins } from "../cabins/useCabins";
import { useEditBooking } from "./useEditBooking";
import Spinner from "../../ui/Spinner";

const CreateBookingForm = ({ bookingToEdit, onCloseModal }) => {
  const isEditSession = Boolean(bookingToEdit);
  const bookingValues = isEditSession
    ? { ...bookingToEdit, cabinId: bookingToEdit.Cabins.id }
    : {};
  const { register, formState, reset, handleSubmit, control } = useForm({
    defaultValues: isEditSession ? bookingValues : {},
  });
  const { errors } = formState;

  const { mutateCreateBooking, isCreatingBooking } = useCreateBooking();
  const { mutateEditBooking, isUpdatingBooking } = useEditBooking();
  const {
    isPending: isLoadingCabins,
    data: Cabins,
    isError,
    error,
  } = useCabins();

  const [newGuestData, setNewGuestData] = useState(null);

  const isWorking = isCreatingBooking || isUpdatingBooking;

  const onGuestSubmit = async (data) => {
    const flag = await returnCountryFlag(data.nationality);

    const guestData = {
      ...data,
      country_flag: flag,
    };

    setNewGuestData(() => guestData);
    reset();
  };

  /*   const handleValidationGuest = (errors) => {};
   */ const onBookingSubmit = (data) => {
    const Cabin = Cabins.find((cabin) => cabin.id === Number(data.cabinId));

    const newBooking = {
      ...data,
      start_date: format(data.start_date, "yyyy-MM-dd HH:mm:ss"),
      end_date: format(data.end_date, "yyyy-MM-dd HH:mm:ss"),
      cabin_price: Cabin.reg_price - Cabin.discount,
      total_price: Cabin.reg_price - Cabin.discount,
      num_of_nights: differenceInCalendarDays(data.end_date, data.start_date),
      has_bought_breakfast: false,
      extra_prices: 0,
      cabinId: data.cabinId,
      status: data.status.toLowerCase(),
    };

    if (isEditSession) {
      mutateEditBooking({ id: bookingToEdit.id, obj: newBooking });
      onCloseModal?.();
      return;
    }

    mutateCreateBooking({ newBooking, newGuestData });
    onCloseModal?.();
  };

  /*   const handleValidationBooking = (errors) => {};
   */

  if (isLoadingCabins) return <Spinner />;

  if (isError) return <p>{error.message}</p>;

  if (newGuestData || isEditSession)
    return (
      <Form onSubmit={handleSubmit(onBookingSubmit)}>
        <FormRow label="Arriving on">
          {/* <Input
            id="start_date"
            type="text"
            {...register("start_date", {
              required: "This field is required",

            })}
          /> */}
          <Controller
            name="start_date"
            id="start_date"
            control={control}
            rules={{
              required: "This field is required",
            }}
            render={({ field, fieldState }) => (
              <>
                <DatePicker
                  id="start_date"
                  selected={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  ref={field.ref}
                  placeholderText="Select a start date"
                  dateFormat="dd/MM/yyyy"
                  className="datepicker-input"
                />
                {fieldState.error && (
                  <p style={{ color: "var(--color-red-700)" }}>
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </FormRow>
        <FormRow label="Departing on">
          {/* <Input
            id="end_date"
            type="text"
            {...register("end_date", {
              required: "This field is required",
              onChange: () => console.log("New guest: ", newGuestData),
            })}
          /> */}
          <Controller
            id="end_date"
            name="end_date"
            control={control}
            rules={{ required: "This field is required" }}
            render={({ field, fieldState }) => (
              <>
                <DatePicker
                  id="end_date"
                  selected={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  ref={field.ref}
                  placeholderText="Select an end date"
                  dateFormat="dd/MM/yyyy"
                  className="datepicker-input"
                />
                {fieldState.error && (
                  <p style={{ color: "var(--color-red-700)" }}>
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </FormRow>

        <FormRow
          label="Number of Guests"
          error={errors?.num_of_guests?.message}
        >
          <Input
            id="num_of_guests"
            type="number"
            defaultValue={1}
            {...register("num_of_guests", {
              required: "This field is required",

              valueAsNumber: true,
            })}
          />
        </FormRow>
        <FormRow label="Cabin to book (ID)" error={errors?.cabinId?.message}>
          <Input
            id="cabinId"
            type="number"
            placeholder="CABIN ID"
            {...register("cabinId", {
              required: "This field is required",
              validate: (value) =>
                Cabins.find((cabin) => cabin.id === Number(value)) ??
                "Cabin not found",

              valueAsNumber: true,
            })}
          />
        </FormRow>
        <FormRow label="Booking status" error={errors?.status?.message}>
          <Input
            id="status"
            type="text"
            defaultValue="unconfirmed"
            placeholder="Checked-in/out"
            {...register("status", {
              required: "This field is required",
            })}
          />
        </FormRow>
        <FormRow label="Observations">
          <Textarea
            disabled={isWorking}
            type="text"
            id="observations"
            defaultValue=""
            {...register("observations")}
          />
        </FormRow>
        <FormRow>
          <Button
            disabled={isWorking}
            variation="secondary"
            type="reset"
            onClick={() => onCloseModal?.()}
          >
            Cancel
          </Button>
          <Button disabled={isWorking} variation="primary" type="submit">
            {isEditSession ? "Update Booking" : "Create Booking"}
          </Button>
        </FormRow>
      </Form>
    );

  return (
    <Form onSubmit={handleSubmit(onGuestSubmit)}>
      <FormRow label="Guest's Full Name" error={errors?.full_name?.message}>
        <Input
          id="full_name"
          type="text"
          {...register("full_name", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Email" error={errors?.email?.message}>
        <Input
          id="email"
          type="email"
          {...register("email", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="National ID" error={errors?.national_id?.message}>
        <Input
          id="national_id"
          type="text"
          {...register("national_id", {
            required: "This field is required",
            valueAsNumber: true,
          })}
        />
      </FormRow>

      <FormRow label="Country" error={errors?.nationality?.message}>
        <Input
          id="nationality"
          type="text"
          {...register("nationality", {
            required: "This field is required",
          })}
        />
      </FormRow>
      <FormRow>
        <Button
          disabled={isWorking}
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isWorking}>Book cabin for this guest</Button>
      </FormRow>
    </Form>
  );
};

export default CreateBookingForm;
