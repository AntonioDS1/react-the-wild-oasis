import Spinner from "../../ui/Spinner";
import CabinRow from "./CabinRow";
import { useCabins } from "./useCabins";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router";
import Empty from "../../ui/Empty";

const CabinTable = ({}) => {
  const { isPending, data: Cabins, isError, error } = useCabins();

  const [searchParams] = useSearchParams();

  if (isPending) return <Spinner />;
  if (isError) return <p>{error.message}</p>;

  /*   const filterValue = searchParams.get("discount") ?? "all";
  const sortValue = searchParams.get("sort") ?? "name-asc";

  const finalCabins = sortBy( FILTERING AND SORTING ON CLIENT SIDE
    Cabins.filter((cabin) =>
      filterValue === "all"
        /////? true
        : filterValue === "with-discount"
         ///// ? cabin.discount
          : filterValue === "no-discount"
           ///// ? !cabin.discount
            : false,
    ),
    sortValue,
  ); */

  if (!Cabins.length) return <Empty recource="cabins" />;

  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 1.7fr 1fr 1fr 1fr 1fr">
        <Table.Header role="row">
          <Table.Head></Table.Head>
          <Table.Head>Cabin</Table.Head>
          <Table.Head>Capacity</Table.Head>
          <Table.Head>Price</Table.Head>
          <Table.Head>Discount</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head></Table.Head>
        </Table.Header>

        <Table.Body
          data={Cabins}
          render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
        />
      </Table>
    </Menus>
  );
};

export default CabinTable;
