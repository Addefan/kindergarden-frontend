import KidInfo from "@/components/kid_info/KidInfo.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import { useParams } from "react-router-dom";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const KidPage = () => {
  const { id } = useParams();

  return (
    <MainWrapper>
      <MainContent>
        <KidInfo query={id} />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(KidPage);
