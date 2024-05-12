import { useEffect, useContext } from "react";
import Loader from "@/components/UI/loader/Loader";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useSearchParams } from "react-router-dom";

const withOAuthFinish = (Page) => (props) => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { saveToken, profile, profileErrors } = useContext(AuthContext);

  useEffect(() => {
    if (token){
      saveToken(token);
    }
  }, []);

  return profile || (!profile && profileErrors)  ?  <Page {...props} /> : <Loader />;
};

export default withOAuthFinish;
