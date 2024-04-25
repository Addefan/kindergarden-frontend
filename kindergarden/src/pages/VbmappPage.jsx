import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";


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
