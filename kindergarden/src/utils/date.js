import moment from "moment";

export const iso8601ToDatetimeLocal = (iso8601) => moment(iso8601).format("YYYY-MM-DDTHH:mm");
