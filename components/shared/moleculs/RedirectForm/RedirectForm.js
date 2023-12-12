import React from "react";

const RedirectForm = ({ Button, redirectURL, method = "get" }) => {
  const accessToken = typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "";

  return (
    <form method={method} style={{ height: "100%" }} action={redirectURL}>
      <input type="hidden" name="token" value={accessToken} />
      {Button}
    </form>
  );
};

export default RedirectForm;
