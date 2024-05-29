import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import Main from "@/components/main/Main.jsx";

const MainPage = () => {
  return (
    <MainWrapper>
      <Main />
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(MainPage));
