import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

const CabinTableOpe = () => {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        defaultValue="all"
        options={[
          { value: "with-discount", label: "With Discount" },
          { value: "no-discount", label: "No Discount" },
        ]}
      />
      <SortBy
        defaultValue="name-asc"
        options={[
          {
            value: "name-asc",
            label: "Sort by Name (A-Z)",
          },
          {
            value: "name-des",
            label: "Sort by Name (Z-A)",
          },
          {
            value: "reg_price-asc",
            label: "Sort by Price (low first)",
          },
          {
            value: "reg_price-des",
            label: "Sort by Price (high first)",
          },
          {
            value: "max_cap-asc",
            label: "Sort by Max Capacity (low first)",
          },
          {
            value: "max_cap-des",
            label: "Sort by Max Capacity (high first))",
          },
        ]}
      />
    </TableOperations>
  );
};

export default CabinTableOpe;
