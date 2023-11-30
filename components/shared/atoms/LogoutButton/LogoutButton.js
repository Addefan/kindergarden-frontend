import React from "react";
import { useLogOut } from "hooks/action/auth";
import { Router } from "routes";
import { LOGIN } from "config/routes";

import { Logout } from "./styled";

const LogoutButton = () => {
  const { logout } = useLogOut();

  return (
    <Logout
      onClick={() =>
        logout({
          onSubmit: () => {
            Router.push(LOGIN.pattern);
          },
        })
      }
    >
      Выйти
    </Logout>
  );
};

export default LogoutButton;
