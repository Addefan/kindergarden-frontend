import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";


import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import Vbmapp from "@/components/vbmapp/Vbmapp.jsx";
import { useParams } from "react-router-dom";

const VbmappPage = () => {
  const { id } = useParams();

  return (
    <>
      <MainWrapper>
        <MainContent>
          <Vbmapp id={id} />
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withRoutesRules(withAuthSecurity(VbmappPage));
