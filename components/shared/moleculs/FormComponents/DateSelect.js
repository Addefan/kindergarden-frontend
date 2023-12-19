import React from "react";

export const DateSelect = ({ initialValue, handleChangeDate }) => (
  <input type="date" name="date" value={initialValue} onChange={handleChangeDate} />
);
