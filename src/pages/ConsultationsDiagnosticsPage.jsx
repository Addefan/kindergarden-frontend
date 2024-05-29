import NotifierProvider from "@/contexts/NotifierContext.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Notifier from "@/components/shared/notifier/Notifier.jsx";
import ConsultationsDiagnostics from "@/components/consultations/ConsultationsDiagnostics.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const ConsultationsDiagnosticsPage = () => {
  return (
    <NotifierProvider>
      <MainWrapper>
        <ConsultationsDiagnostics />
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  );
};

export default withAuthSecurity(withRoutesRules(ConsultationsDiagnosticsPage));
