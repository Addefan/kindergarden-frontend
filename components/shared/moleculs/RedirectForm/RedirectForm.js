import React from "react";
import { useCookies } from "react-cookie";

const RedirectForm = ({ Button, redirectURL, next, method = "get" }) => {
  const accessToken = typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "";
  const [cookies] = useCookies(["csrftoken"]);

  return (
    <form method={method} action={redirectURL}>
      <input type="hidden" name="token" value={accessToken} />
      <input type="hidden" name="next" value={next} />
      <input id="csrf" type="hidden" name="csrfmiddlewaretoken" value={cookies.csrftoken} />
      {Button}
    </form>
  );
};

export default RedirectForm;
