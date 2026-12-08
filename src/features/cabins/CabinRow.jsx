import styled from "styled-components";
import PropTypes from "prop-types";
//import { getCabinImages } from "../../services/apiStorage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCabin, deleteCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

import { getCabinImages } from "../../services/apiStorage";
import CreateCabinForm from "./CreateCabinForm";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";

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
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

function CabinRow({ cabin }) {
  const { mutate: createCabin, isCreating } = useMutation({
    mutationFn: addCabin,
    onSuccess: () => {
      toast.success("New cabin successfully created");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
  const {
    name,
    maxCapacity,
    regularPrice,
    discount,
    image,
    description,

    $id: cabinId,
  } = cabin;
  function handleDuplicate() {
    createCabin({
      name: `copy of ${name}`,
      maxCapacity,
      regularPrice,
      discount,
      image,
      description,
    });
  }
  const queryClient = useQueryClient();
  const { isLoading, mutate } = useMutation({
    mutationFn: (id) => deleteCabin(id),
    onSuccess: () => {
      toast.success("cabin successfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
    },
    onError: (err) => toast.err(err.message),
  });
  return (
    <>
      <Table.Row>
        {image && <Img src={getCabinImages(image)} />}
        <Cabin>{name}</Cabin>
        <div>fits up to {maxCapacity} guests</div>
        <Price>{regularPrice}</Price>
        <Discount>{discount}</Discount>
        <div>
          <Button
            size="small"
            variation="secondary"
            onClick={handleDuplicate}
            disabled={isCreating}
          >
            <HiSquare2Stack />
          </Button>
          <Modal>
            <Modal.Open>
              {" "}
              <Button size="small" variation="secondary">
                <HiTrash />
              </Button>
            </Modal.Open>
            <Modal.Window>
              <ConfirmDelete
                resourceName="cabins"
                disabled={isLoading}
                onConfirm={() => mutate(cabinId)}
              />
            </Modal.Window>

            <Modal.Open opens="edit">
              <Button size="small" variation="secondary">
                <HiPencil />
              </Button>
            </Modal.Open>
            <Modal.Window name="edit">
              <CreateCabinForm cabinToEdit={cabin} />
            </Modal.Window>
          </Modal>
        </div>
      </Table.Row>
    </>
  );
}

export default CabinRow;
CabinRow.propTypes = {
  cabin: PropTypes.shape({
    name: PropTypes.string.isRequired,
    maxCapacity: PropTypes.number.isRequired,
    regularPrice: PropTypes.number.isRequired,
    discount: PropTypes.number,
    image: PropTypes.string.isRequired,
    $id: PropTypes.number,
    description: PropTypes.string,
  }).isRequired,
};
