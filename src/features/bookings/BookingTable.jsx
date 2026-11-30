import BookingRow from "./BookingRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import { useBookings } from "./useBookings";
import Spinner from "../../ui/Spinner";
import Pagination from "../../ui/Pagination";

function BookingTable() {
  const { data: Bookings, count, isPending, error, isError } = useBookings();

  if (isPending) return <Spinner />;

  if (isError) return <p>{error.message}</p>;

  if (!Bookings.length) return <Empty recource="bookings" />;

  /*   const filterValue = getFromUrl("status"); CLIENT SIDE FILTERING AND SORTING
  const finalBookings = sortBy(
    Bookings.filter((booking) =>
      filterValue === "all"
       ///// ? true
        : filterValue === "checked-out"
       /////   ? booking.status === "checked-out"
          : filterValue === "checked-in"
        /////    ? booking.status === "checked-in"
            : filterValue === "unconfirmed"
         /////     ? booking.status === "unconfirmed"
              : true,
    ),
    getFromUrl("sort"),
  ); */

  return (
    <Menus>
      <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
        <Table.Header role="row">
          <Table.Head>Cabin</Table.Head>
          <Table.Head>Guest</Table.Head>
          <Table.Head>Dates</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Amount</Table.Head>
          <Table.Head></Table.Head>
        </Table.Header>

        <Table.Body
          data={Bookings}
          render={(booking) => (
            <BookingRow key={booking.id} booking={booking} />
          )}
        />

        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default BookingTable;
