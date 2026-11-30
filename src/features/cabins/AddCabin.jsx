import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateCabinForm from "./CreateCabinForm";

const AddCabin = () => {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button>Add a new cabin</Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCabinForm />
        </Modal.Window>
        {/*
      <Modal.Open opens="cabin-table">
      <Button>Show Table</Button>
      </Modal.Open>
      <Modal.Window name="cabin-table">
      <CabinTable />
      </Modal.Window> */}
      </Modal>
    </div>
  );
};

export default AddCabin;

/* const AddCabin = ({}) => {
  const [IsOpenModal, setIsOpenModal] = useState(false);
  return (
    <div>
      <Button onClick={() => setIsOpenModal((prev) => !prev)}>
        {!IsOpenModal ? "Add new Cabin" : "Close form"}
      </Button>
      {IsOpenModal && (
        <Modal onClose={() => setIsOpenModal(false)}>
          <CreateCabinForm onCloseModal={() => setIsOpenModal(false)} />
        </Modal>
      )}
    </div>
  );
}; */

/* export default AddCabin; */
