import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

const BookingTableOpe = () => {
  return (
    <TableOperations>
      <Filter
        filterField="status"
        options={[
          { value: "checked-out", label: "Checked Out" },
          { value: "checked-in", label: "Checked In" },
          { value: "unconfirmed", label: "Unconfirmed" },
        ]}
      />

      <SortBy
        options={[
          { value: "start_date-desc", label: "Sort by date (recent first)" },
          { value: "start_date-asc", label: "Sort by date (earlier first)" },
          {
            value: "total_price-desc",
            label: "Sort by amount (high first)",
          },
          { value: "total_price-asc", label: "Sort by amount (low first)" },
        ]}
      />
    </TableOperations>
  );
};

export default BookingTableOpe;
