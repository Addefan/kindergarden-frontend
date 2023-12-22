import { iso8601ToDayMonthYear } from "../../../utils/date";

export const menuToCalendarEvent = (menu) => ({
  ...menu,
  title: `Меню на ${iso8601ToDayMonthYear(menu.date)}`,
  start: new Date(`${menu.date} 09:00`),
  end: new Date(`${menu.date} 18:00`),
});
