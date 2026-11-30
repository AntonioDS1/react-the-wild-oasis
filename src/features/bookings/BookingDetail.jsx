import styled from "styled-components";

import BookingDataBox from "./BookingDataBox";
import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "./useBooking";
import Spinner from "../../ui/Spinner";
import { useNavigate } from "react-router";
import { useCheckout } from "./useCheckout";
import { useDeleteBooking } from "./useDeleteBooking";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Empty from "../../ui/Empty";

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

function BookingDetail() {
  const { data: Booking, isPending, error, isError } = useBooking();

  const { mutateDeleteBooking, isDeletingBooking } = useDeleteBooking();

  const navigate = useNavigate();

  const moveBack = useMoveBack();

  const { mutateCheckedOut } = useCheckout();

  const handleDelete = () => {
    mutateDeleteBooking(Booking.id, {
      onSuccess: () => navigate("/bookings"),
    });
  };

  const statusToTagName = {
    unconfirmed: "blue",
    "checked-in": "green",
    "checked-out": "silver",
  };

  if (isPending) return <Spinner />;
  if (!Booking) return <Empty resource="booking" />;
  if (isError) return <p>{error.message}</p>;
  const { status, id } = Booking;

  return (
    <>
      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="h1">Booking #{id}</Heading>
          <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
        </HeadingGroup>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={Booking} />

      <ButtonGroup>
        {status === "unconfirmed" ? (
          <Button
            variation="primary"
            onClick={() => navigate(`/checkin/${id}`)}
          >
            Ckeck In
          </Button>
        ) : status === "checked-in" ? (
          <Button
            variation="primary"
            onClick={() => mutateCheckedOut(Booking.id)}
          >
            Ckeck Out
          </Button>
        ) : null}
        <Button variation="secondary" onClick={moveBack}>
          Back
        </Button>
        <Modal>
          <Modal.Open opens="booking-delete">
            <Button variation="danger" onClick={handleDelete}>
              Delete booking
            </Button>
          </Modal.Open>
          <Modal.Window name="booking-delete">
            <ConfirmDelete
              resourceName="bookings"
              disabled={isDeletingBooking}
              onConfirm={handleDelete}
            />
          </Modal.Window>
        </Modal>
      </ButtonGroup>
    </>
  );
}

export default BookingDetail;
