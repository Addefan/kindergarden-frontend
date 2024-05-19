import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";

const RedirectForm = ({ Button, redirectURL, method = "get", next = "test_list" }) => {
  const { token } = useContext(AuthContext);

  return (
    <form method={method} className="w-100 h-100 d-flex align-content-center justify-content-center" action={redirectURL}>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="next" value={next} />
      {Button}
    </form>
  );
};

export default RedirectForm;