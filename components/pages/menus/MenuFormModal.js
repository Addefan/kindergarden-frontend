import React from "react";
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import Loader from "../../shared/atoms/Loader";
import MenuForm from "./MenuForm";
import { useCreateMenu, useUpdateMenu } from "../../../hooks/action/menus";
import { iso8601ToDayMonthYear } from "../../../utils/date";

const MenuFormModal = ({ show, setShow, menu, updateMenus }) => {
  const isCreating = menu.id === undefined; // creating or updating menu
  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const { createMenu, isMenuCreating, createError } = useCreateMenu();
  const { updateMenu, isMenuUpdating, updateError } = useUpdateMenu({ id: menu.id });

  const onSubmit = async (values) => {
    if (!isCreating) {
      const updatedMenu = await updateMenu(values);
      if (!updateError) {
        updateMenus({
          ...updatedMenu,
          title: `Меню на ${iso8601ToDayMonthYear(menu.date)}`,
          start: new Date(`${updatedMenu.date} 09:00`),
          end: new Date(`${updatedMenu.date} 18:00`),
        });
        switchShow();
      }
    } else {
      const createdMenu = await createMenu(values);
      if (!createError) {
        updateMenus({
          ...createdMenu,
          title: `Меню на ${iso8601ToDayMonthYear(menu.date)}`,
          start: new Date(`${createdMenu.date} 09:00`),
          end: new Date(`${createdMenu.date} 18:00`),
        });
        switchShow();
      }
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
