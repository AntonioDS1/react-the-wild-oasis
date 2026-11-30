import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CabinTable from "../features/cabins/CabinTable";
import AddCabin from "../features/cabins/AddCabin";
import CabinTableOpe from "../features/cabins/CabinTableOpe";

function Cabins() {
  /*

    REACT QUERY:

      Tutto lo stato remoto è cached, in modo che non siano necessarie più richieste API.

      Re-fetching automatico quando lo stato remoto cambia.

      Pre-fetching quando sappiamo che lo stato sarà necessario dopo (paginazione).

      Offline support con i dati cached.

  */

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All cabins</Heading>
        <CabinTableOpe />
      </Row>
      <Row>
        <CabinTable />
        <AddCabin />
      </Row>
    </>
  );
}

export default Cabins;
