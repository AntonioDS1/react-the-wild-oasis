import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "../bookings/useBooking";
import Spinner from "../../ui/Spinner";
import Checkbox from "../../ui/Checkbox";
import { useState } from "react";
import { formatCurrency } from "../../utils/helpers";
import { useCheckin } from "../bookings/useCheckin";
import { useSettings } from "../settings/useSettings";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const moveBack = useMoveBack();

  const { data: booking, isPending, isError, error } = useBooking();
  const { mutateCheckedIn, isCheckingIn } = useCheckin();
  const { data: settings, isPending: isLoadingSettings } = useSettings();
  const [paidBreakfast, setPaidBreakfast] = useState(false);
  const [confirmedPaid, setConfirmedPaid] = useState(() => booking?.has_paid);

  if (isPending || isLoadingSettings) return <Spinner />;
  if (isError) return <p>{error.message}</p>;
  const {
    id: bookingId,
    Guests,
    total_price: totalPrice,
    num_of_guests: numGuests,
    has_bought_breakfast: hasBreakfast,
    num_of_nights: numNights,
  } = booking;

  const optionalBreakfastPrice =
    settings.breakfast_price * numGuests * numNights;

  function handleCheckin() {
    if (!confirmedPaid) return;

    if (paidBreakfast) {
      mutateCheckedIn({
        bookingId,
        breakfast: {
          has_bought_breakfast: true,
          extra_prices: optionalBreakfastPrice,
          total_price: totalPrice + optionalBreakfastPrice,
        },
      });
    } else mutateCheckedIn({ bookingId, breakfast: {} });
  }

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Check in booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      {!hasBreakfast && (
        <Box>
          <Checkbox
            checked={paidBreakfast}
            disabled={isCheckingIn || isLoadingSettings}
            onChange={() => setPaidBreakfast((prev) => !prev)}
          >
            I confirm that {Guests.full_name} has paid to add breakfast for $
            {optionalBreakfastPrice}
          </Checkbox>
        </Box>
      )}

      <Box>
        <Checkbox
          checked={confirmedPaid}
          disabled={booking.has_paid || isCheckingIn || isLoadingSettings}
          onChange={() => setConfirmedPaid((prev) => !prev)}
        >
          I confirm that {Guests.full_name} has paid the total amount of{" "}
          {!paidBreakfast
            ? formatCurrency(totalPrice)
            : `${formatCurrency(totalPrice + optionalBreakfastPrice)},
            ${formatCurrency(totalPrice)} + ${formatCurrency(optionalBreakfastPrice)}`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button
          disabled={!confirmedPaid || isCheckingIn}
          onClick={handleCheckin}
        >
          Check in booking #{bookingId}
        </Button>
        <Button
          disabled={isCheckingIn}
          variation="secondary"
          onClick={moveBack}
        >
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
