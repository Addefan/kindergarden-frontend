import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import GroupsContextProvider from "@/contexts/GroupsContext.jsx";
import NotifierProvider from "@/contexts/NotifierContext.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Notifier from "@/components/shared/notifier/Notifier.jsx";
import Groups from "@/components/groups/Groups.jsx";

const GroupsPage = () => {
  return (
    <GroupsContextProvider>
      <NotifierProvider>
        <MainWrapper>
          <Groups />
        </MainWrapper>
        <Notifier />
      </NotifierProvider>
    </GroupsContextProvider>
  );
};

export default withRoutesRules(withAuthSecurity(GroupsPage));
