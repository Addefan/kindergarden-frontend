import { useContext, useEffect, useState } from "react";
import Loader from "@/components/UI/loader/Loader";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useSearchParams } from "react-router-dom";

const withOAuthFinish = (Page) => (props) => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { saveToken, profile, isProfileLoading, profileErrors } = useContext(AuthContext);

  const [isQueryLoading, setIsQueryLoading] = useState(true);
  const [isTokenHandled, setIsTokenHandled] = useState(false);
  const [isProfileHandled, setIsProfileHandled] = useState(true);

  useEffect(() => {
    if (token) {
      saveToken(token);
      setIsTokenHandled(true);
      setIsProfileHandled(false);
    }
    setIsQueryLoading(false);
  }, []);

  useEffect(() => {
    if (isTokenHandled && !isProfileLoading && !profileErrors) {
      if (profile) {
        setIsProfileHandled(true);
      }
    }
  }, [isTokenHandled, isProfileLoading]);

  return isQueryLoading || !isProfileHandled ? <Loader /> : <Page {...props} />;
};

export default withOAuthFinish;
