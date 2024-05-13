import NotifierProvider from "@/contexts/NotifierContext.jsx";
import Notifier from "@/components/shared/notifier/Notifier.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import PrimaryDiagnostics from "@/components/primary_diagnostics/PrimaryDiagnostics.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

const PrimaryDiagnosticsPage = () => {
  return (
    <NotifierProvider>
      <MainWrapper>
        <PrimaryDiagnostics />
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  );
};

export default withRoutesRules(withAuthSecurity(PrimaryDiagnosticsPage));
