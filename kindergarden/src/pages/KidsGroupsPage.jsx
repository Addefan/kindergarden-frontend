import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import KidsGroups from "@/components/kids_groups/KidsGroups.jsx";

const GroupsPage = () => {
  return (
    <>
      <MainWrapper>
        <MainContent>
          <KidsGroups />
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(GroupsPage);
