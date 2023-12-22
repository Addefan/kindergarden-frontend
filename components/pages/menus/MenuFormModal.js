import React from "react";
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import Loader from "../../shared/atoms/Loader";
import MenuForm from "./MenuForm";
import { useCreateMenu, useUpdateMenu } from "../../../hooks/action/menus";
import { menuToCalendarEvent } from "./utils";

const MenuFormModal = ({ show, setShow, menu, updateMenus }) => {
  const isCreating = menu.id === undefined; // creating or updating menu
  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const { createMenu, isMenuCreating, createError } = useCreateMenu();
  const { updateMenu, isMenuUpdating, updateError } = useUpdateMenu({ id: menu.id });

  const onSubmit = async (values) => {
    const action = isCreating ? createMenu : updateMenu;
    const error = isCreating ? createError : updateError;
    const newMenu = await action(values);
    if (!error) {
      updateMenus(menuToCalendarEvent(newMenu));
      switchShow();
    }
  };

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{isCreating ? "Создание меню" : "Изменение меню"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {createError && <Alert variant="danger">Произошла ошибка при создании</Alert>}
        {updateError && <Alert variant="danger">Произошла ошибка при редактировании</Alert>}
        {(isMenuCreating || isMenuUpdating) && <Loader />}
        <MenuForm className="mb-3" menu={menu} onSubmit={onSubmit} />
      </Modal.Body>
    </Modal>
  );
};

export default MenuFormModal;
