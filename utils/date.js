import moment from "moment";
import { capitalize } from "./strings";

export const iso8601ToDatetimeLocal = (iso8601) => moment(iso8601).format("YYYY-MM-DDTHH:mm");

export const iso8601ToDayMonthYear = (iso8601) => moment(iso8601).format("DD.MM.YYYY");

export const dateToIso8601 = (date) => moment(date).format("YYYY-MM-DD");

export const getCurrentPeriodMonth = () => {
  // TODO убрать отсюда и всегда испоьзовать с бекенда
  const monthsByPeriod = {
    9: ["9", "10", "11"],
    12: ["12", "1", "2", "3", "4"],
    5: ["5", "6", "7", "8"],
  };
  let periodMonth = 0;

  Object.keys(monthsByPeriod).forEach((monthNumber) => {
    if (monthsByPeriod[monthNumber].includes(moment().format("M"))) {
      periodMonth = monthNumber;
    }
  });

  return +periodMonth;
};

export const dateToMonthAndYearString = (date) =>
  capitalize(date.toLocaleDateString("ru", { month: "long", year: "numeric" }));

export const getMonthsByRange = (startDate, endDate) => {
  const start = new Date(new Date(startDate).setDate(1));
  const end = new Date(endDate).setDate(1);
  const months = [new Date(start)];

  while (start < end) {
    start.setMonth(start.getMonth() + 1);
    months.push(new Date(start));
  }

  return months;
};

export const checkDateYearAndMonthEqual = (date1, date2) => {
  date1 = new Date(date1);
  date2 = new Date(date2);

  if (Number.isNaN(date1) || Number.isNaN(date2) || !date1 || !date2) {
    return false;
  }
  return date1.getFullYear() === date2.getFullYear() && date1.getMonth() === date2.getMonth();
};
