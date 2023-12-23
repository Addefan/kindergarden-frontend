import React from "react";
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import { Button, ListGroup } from "react-bootstrap";
import { useDeleteMenu } from "../../../hooks/action/menus";
import ButtonSpinner from "../../shared/atoms/Spinner/ButtonSpinner";
import userHasAccess from "../../../roles/userHasAccess";
import { showDeleteAndUpdateMenuButtons } from "../../../roles/rules/pages";

const MenuModal = ({ show, setShow, menu, updateMenus, onStartEdit }) => {
  const isShowDeleteAndUpdateMenuButtons = userHasAccess(
    { role: window.localStorage.getItem("role") },
    showDeleteAndUpdateMenuButtons
  );
  const { deleteMenu, isMenuDeleting, deleteError } = useDeleteMenu({ id: menu.id });

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onDeleteClick = async () => {
    await deleteMenu({});
    if (!deleteError) {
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
        {deleteError && <Alert variant="danger">Произошла ошибка при удалении</Alert>}
        <ListGroup as="ol" numbered>
          {menu.dishes
            ?.sort((a, b) => (a.id > b.id ? 1 : -1))
            ?.map((dish) => (
              <ListGroup.Item as="li" key={dish.id}>
                {dish.name}
              </ListGroup.Item>
            ))}
        </ListGroup>
        {isShowDeleteAndUpdateMenuButtons && (
          <div className="mt-3">
            <Button variant="primary" onClick={onStartEdit} className="me-2" disabled={isMenuDeleting}>
              Редактировать меню
            </Button>
            <Button variant="danger" type="submit" onClick={onDeleteClick} disabled={isMenuDeleting}>
              <ButtonSpinner isLoading={isMenuDeleting} />
              Удалить меню
            </Button>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default MenuModal;
