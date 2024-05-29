import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Schedule from "@/components/schedule/Schedule.jsx";
import NotifierProvider from "@/contexts/NotifierContext.jsx";
import Notifier from "@/components/shared/notifier/Notifier.jsx";

const SchedulePage = () => {
  return (
    <NotifierProvider>
      <MainWrapper>
        <Schedule />
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  );
};

export default withAuthSecurity(withRoutesRules(SchedulePage));
