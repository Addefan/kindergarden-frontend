import { useContext, useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment/moment";

/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";
import MenuModal from "@/components/menus/MenuModal.jsx";
import MenuFormModal from "@/components/menus/MenuFormModal.jsx";
import { clickMenuSlot } from "@/router/rules/elements.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import userHasAccess from "@/services/hasAccess.js";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getMenuApi } from "@/api/state/menu.js";
import { dateToIso8601 } from "@/services/date.js";

const Menus = () => {
  const { role } = useContext(AuthContext);
  const localizer = momentLocalizer(moment);
  const [menus, setMenus] = useState([]);

  const [fetchMenus, isMenusLoading] = useLoaderAndErrors(getMenuApi);

  const canClickMenuSlot = userHasAccess({ role }, clickMenuSlot);

  useEffect(() => {(
    async () => {
    const menusData = await fetchMenus();
    setMenus(menusData);
  })()}, []);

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
  const onSelectMenu = (menu) => {
    setCurrentMenu(menu);
    setShowMenu(true);
  };

  const [showFormMenu, setShowFormMenu] = useState(false);
  const onStartEdit = () => {
    setShowMenu(false);
    setShowFormMenu(true);
  };
  const onSelectSlot = (slotInfo) => {
    if (!canClickMenuSlot) {
      return;
    }

    setCurrentMenu({
      date: dateToIso8601(slotInfo.start),
    });
    setShowFormMenu(true);
  };

  return (
    <>
      <div className="p-4">
        <h1 className="text-center">Меню по дням</h1>
        {isMenusLoading ? (
          <Loader />
        ) : (
          <Calendar
            className="px-4 pb-4"
            localizer={localizer}
            events={menus}
            views={["month", "week", "day"]}
            onSelectEvent={onSelectMenu}
            onSelectSlot={onSelectSlot}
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
      <MenuFormModal show={showFormMenu} setShow={setShowFormMenu} menu={currentMenu} updateMenus={updateMenus} />
    </>
  );
};

export default Menus;
