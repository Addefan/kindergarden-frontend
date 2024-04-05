import React, { useContext } from "react";

import { Logout } from "@/components/UI/buttons/LogoutButton/styled.js";
import AuthContext from "@/contexts/AuthContext.jsx";

const LogoutButton = () => {
  const { logout } = useContext(AuthContext);

  return (
    <Logout onClick={logout}>
      Выйти
    </Logout>
  );
};

export default LogoutButton;
