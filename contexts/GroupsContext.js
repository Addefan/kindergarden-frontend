import React, { createContext, useState } from "react";

export const GroupsContext = createContext({});

const GroupsContextProvider = ({ children }) => {
  const [visits, setVisits] = useState([]);

  const context = {
    visits,
    setVisits,
  };

  return <GroupsContext.Provider value={context}>{children}</GroupsContext.Provider>;
};

export default GroupsContextProvider;
