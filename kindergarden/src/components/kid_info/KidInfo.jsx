import { useContext, useEffect, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getChildApi } from "@/api/state/child.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import { Wrapper } from "@/components/kid_info/styled.js";
import LeftUserInfo from "@/components/kid_info/LeftUserInfo/LeftUserInfo.jsx";
import RightUserInfo from "@/components/kid_info/RightUserInfo/RightUserInfo.jsx";
// import RightUserInfo from "@/components/kid_info/RightUserInfo/RightUserInfo.jsx";

const KidInfo = ({ query: id }) => {
  const { profile: user } = useContext(AuthContext);
  const [child, setChild] = useState([]);
  const [getChild, isChildLoading] = useLoaderAndErrors(getChildApi);

  const { last_name, first_name, patronymic, birthdate } = child;
  const fullName = patronymic ? `${last_name} ${first_name} ${patronymic}` : `${first_name} ${last_name}`;
  useEffect(() => {
    (async () => {
      const data = await getChild({id: id});
      setChild(data);
    })();
  }, []);
  return isChildLoading || !last_name ? (
      <Loader />
    ) : (
      <>
        <UserInfoCard fullName={fullName} birthdate={birthdate} />
        <Wrapper>
          <LeftUserInfo child={child} />
          <RightUserInfo child={child} userId={user.id} />
        </Wrapper>
      </>
    )
};

export default KidInfo