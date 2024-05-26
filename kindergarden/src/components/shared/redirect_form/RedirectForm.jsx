import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useCookies } from "react-cookie";

const RedirectForm = ({ Button, redirectURL, next, method = "get", className = "" }) => {
  const { token } = useContext(AuthContext);
  const [cookies] = useCookies(["csrftoken"]);

  return (
    <form method={method} className={`${className}`} action={redirectURL}>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="next" value={next} />
      <input id="csrf" type="hidden" name="csrfmiddlewaretoken" value={cookies.csrftoken} />
      {Button}
    </form>
  );
};

export default RedirectForm;