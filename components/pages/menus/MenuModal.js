import React from "react";
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import { Button, ListGroup } from "react-bootstrap";
import { useDeleteMenu } from "../../../hooks/action/menus";
import ButtonSpinner from "../../shared/atoms/Spinner/ButtonSpinner";

const MenuModal = ({ show, setShow, menu, updateMenus }) => {
  const { deleteMenu, isMenuDeleting, deletingError } = useDeleteMenu({ id: menu.id });

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onDeleteClick = async () => {
    await deleteMenu({});
    if (!deletingError) {
      updateMenus({ id: menu.id });
      switchShow();
    }
  };

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{menu.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {deletingError && <Alert variant="danger">Произошла ошибка при удалении</Alert>}
        <ListGroup as="ol" numbered className="mb-3">
          {menu.dishes?.map((dish) => (
            <ListGroup.Item as="li" key={dish.id}>
              {dish.name}
            </ListGroup.Item>
          ))}
        </ListGroup>
        <Button variant="danger" type="submit" onClick={onDeleteClick} disabled={isMenuDeleting}>
          <ButtonSpinner isLoading={isMenuDeleting} />
          Удалить меню
        </Button>
      </Modal.Body>
    </Modal>
  );
};

export default MenuModal;
