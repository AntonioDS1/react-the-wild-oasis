import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";
import CreateCabinForm from "./CreateCabinForm";
import { useDeleteCabin } from "./useDeleteCabin";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";
import { useCreateCabin } from "./useCreateCabin";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Tag from "../../ui/Tag";

/* const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 1.7fr 1fr 1fr 1fr;
  column-gap: 1.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;
  box-sizing: border-box;
  min-width: 100%;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`; */

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
  min-width: 100%;
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
  min-width: 100%;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
  min-width: 100%;
`;

const BtnsContainer = styled.div`
  min-width: 100%;

  display: flex;
  gap: 1.8rem;
`;

const CabinRow = ({ cabin }) => {
  const {
    id: cabinId,
    name,
    max_cap,
    reg_price,
    discount,
    description,
    image,
    booked,
  } = cabin;

  const { isDeleting, mutateDeleteCabin } = useDeleteCabin();

  const { isCreatingCabin, createCabin } = useCreateCabin();

  const handleDuplicate = (e) => {
    e.preventDefault();
    createCabin({
      ...cabin,
      id: +cabin.id + 1,
      name: `Copy of ${name}`,
    });
  };
  const statusToTagName = {
    booked: "silver",
    available: "green",
  };

  return (
    <Table.Row>
      <Img src={image} alt="Cabin indoor" />
      <Cabin>
        {name} {`(ID: ${cabinId})`}
      </Cabin>
      <div style={{}}>Fits up to {max_cap}</div>
      <Price>{formatCurrency(reg_price)}</Price>
      {discount ? (
        <Discount>{formatCurrency(discount)}</Discount>
      ) : (
        <span>&mdash;</span>
      )}
      <Tag type={statusToTagName[booked ? "booked" : "available"]}>
        {booked ? "booked" : "available"}
      </Tag>
      <BtnsContainer>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={cabinId} />
            <Menus.List id={cabinId}>
              <Menus.Button
                disabled={isCreatingCabin}
                icon={<HiSquare2Stack />}
                onClick={handleDuplicate}
              >
                Duplicate
              </Menus.Button>
              <Modal.Open opens="cabin-edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="cabin-delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>
          </Menus.Menu>
          <Modal.Window name="cabin-edit">
            <CreateCabinForm cabinToEdit={cabin} />
          </Modal.Window>

          <Modal.Window name="cabin-delete">
            <ConfirmDelete
              resourceName="cabins"
              disabled={isDeleting}
              onConfirm={() => mutateDeleteCabin(cabinId)}
            />
          </Modal.Window>
        </Modal>
      </BtnsContainer>
    </Table.Row>
  );
};

export default CabinRow;
