import React from "react";

const RedirectForm = ({ Button, redirectURL, method = "get", next = "test_list" }) => {
  const accessToken = typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "";

  return (
    <form method={method} style={{ height: "100%" }} action={redirectURL}>
      <input type="hidden" name="token" value={accessToken} />
      <input type="hidden" name="next" value={next} />
      {Button}
    </form>
  );
};

export default RedirectForm;
