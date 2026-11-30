import AssignBooking from "../features/bookings/AssignBooking";
import BookingTable from "../features/bookings/BookingTable";
import BookingTableOpe from "../features/bookings/BookingTableOpe";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

function Bookings() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All bookings</Heading>
        <BookingTableOpe />
      </Row>
      <Row>
        <BookingTable />
        <AssignBooking />
      </Row>
    </>
  );
}

export default Bookings;
