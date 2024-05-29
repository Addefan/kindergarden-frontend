import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Diagnostics from "@/components/diagnostics/Diagnostics.jsx";
import { useSearchParams } from "react-router-dom";

const DiagnosticsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultDiagnostic = searchParams.get("diagnostic");
  const defaultGroup = searchParams.get("group");
  const defaultChild = searchParams.get("child");

  return (
    <MainWrapper>
      <div className="container-fluid">
        <Diagnostics defaultDiagnostic={defaultDiagnostic} defaultGroup={defaultGroup} defaultChild={defaultChild} />
      </div>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(DiagnosticsPage));
