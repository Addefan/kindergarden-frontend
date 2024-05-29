import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import KidsResults from "@/components/child_results/parents_results/KidsResults.jsx";
import { MainContent } from "@/components/shared/main_content/styled.js";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";

const ParentsResultsPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <KidsResults />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(ParentsResultsPage));
