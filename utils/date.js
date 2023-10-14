import moment from "moment";

export const iso8601ToDatetimeLocal = (iso8601) =>  moment(iso8601).format("YYYY-MM-DDTHH:mm");

export const getCurrentPeriodMonth = () => {
  const monthsByPeriod = {
    9: ["9", "10", "11"],
    12: ["12", "1", "2", "3", "4"],
    5: ["5", "6", "7", "8"]
  };
  let periodMonth = 0;

  Object.keys(monthsByPeriod).forEach((monthNumber) => {
    if (monthsByPeriod[monthNumber].includes(moment().format("M"))) {
      periodMonth = monthNumber;
    }
  });

  return +periodMonth;
};