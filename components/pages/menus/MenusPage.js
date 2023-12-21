import React, { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment/moment";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import Header from "../../shared/moleculs/Header";
import Loader from "../../shared/atoms/Loader";
import { useMenus } from "../../../hooks/state/menus";
/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";
import MenuModal from "./MenuModal";

const MenusPage = () => {
  const localizer = momentLocalizer(moment);
  const { fetchMenus, isMenusLoading, menus } = useMenus();

  useEffect(async () => {
    await fetchMenus({});
  }, []);

  const updateMenus = (newMenu) => {
    const existingMenuIndex = menus.findIndex((menu) => menu.id === newMenu.id);

    if (existingMenuIndex === -1) {
      menus.push(newMenu);
    } else {
      menus[existingMenuIndex] = newMenu;
    }
  };

  const [currentMenu, setCurrentMenu] = useState({});
  const [showMenu, setShowMenu] = useState(false);
  const onSelectMenu = (slotInfo) => {
    setCurrentMenu(slotInfo);
    setShowMenu(true);
  };

  const onStartEdit = () => {};

  return (
    <>
      <Header />
      <div className="p-4">
        <h1 class="text-center">Меню по дням</h1>
        {isMenusLoading ? (
          <Loader />
        ) : (
          <Calendar
            className="px-4 pb-4"
            localizer={localizer}
            events={menus}
            views={["month", "week", "day"]}
            onSelectEvent={onSelectMenu}
            selectable
            style={{ height: 600 }}
            messages={{
              today: "Сегодня",
              previous: "Назад",
              next: "Вперёд",
              day: "День",
              week: "Неделя",
              month: "Месяц",
            }}
          />
        )}
      </div>
      <MenuModal
        show={showMenu}
        setShow={setShowMenu}
        menu={currentMenu}
        updateMenus={updateMenus}
        onStartEdit={onStartEdit}
      />
    </>
  );
};

export default withAuthSecurity(MenusPage);
