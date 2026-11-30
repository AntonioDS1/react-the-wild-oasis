import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateBookingForm from "./CreateBookingForm";

const AssignBooking = () => {
  return (
    <div>
      <Modal>
        <Modal.Open opens="booking-form">
          <Button variation="primary" size="large">
            Assign a new booking
          </Button>
        </Modal.Open>
        <Modal.Window name="booking-form">
          <CreateBookingForm />
        </Modal.Window>
      </Modal>
    </div>
  );
};

export default AssignBooking;
