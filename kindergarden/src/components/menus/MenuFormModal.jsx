import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import MenuForm from "@/components/menus/MenuForm.jsx";

import { useLoaderAndErrors } from "@/hooks/api.js";
import { createMenuApi, updateMenuApi } from "@/api/action/menu.js";

import { menuToCalendarEvent } from "@/services/date.js";

const MenuFormModal = ({ show, setShow, menu, updateMenus }) => {
  const isCreating = menu.id === undefined; // creating or updating menu
  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const [ createMenu, isMenuCreating, createError ] = useLoaderAndErrors(createMenuApi);
  const [ updateMenu, isMenuUpdating, updateError ] = useLoaderAndErrors(updateMenuApi);


  const onSubmit = async (values) => {
    console.log(values);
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
        <MenuForm className="mb-3" menu={menu} onSubmit={onSubmit} isLoading={isMenuCreating || isMenuUpdating} />
      </Modal.Body>
    </Modal>
  );
};

export default MenuFormModal;
