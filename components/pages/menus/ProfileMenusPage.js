import React, { useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment/moment";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import Header from "../../shared/moleculs/Header";
import Loader from "../../shared/atoms/Loader";
import { useMenus } from "../../../hooks/state/menus";
/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";

const ProfileMenusPage = () => {
  const localizer = momentLocalizer(moment);
  const { fetchMenus, isMenusLoading, menus } = useMenus();

  useEffect(async () => {
    await fetchMenus({});
  }, []);

  return (
    <>
      <Header />
      <div className="p-4">
        <h1 class="text-center">Меню по дням</h1>
        {isMenusLoading ? (
          <Loader />
        ) : (
          <Calendar
            className="p-4"
            localizer={localizer}
            events={menus}
            views={["month", "week", "day"]}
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
    </>
  );
};

export default withAuthSecurity(ProfileMenusPage);
