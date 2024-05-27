import NotifierProvider from "@/contexts/NotifierContext.jsx";
import Notifier from "@/components/shared/notifier/Notifier.jsx";
import Login from "@/components/login/Login.jsx";
import withoutAuthSecurity from "@/hocs/withoutAuthSecurity.jsx";

const LoginPage = () => (
  <NotifierProvider>
    <Login />
    <Notifier />
  </NotifierProvider>
);

export default withoutAuthSecurity(LoginPage);
